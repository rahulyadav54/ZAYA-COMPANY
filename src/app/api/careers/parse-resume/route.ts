import { NextResponse } from 'next/server';
import zlib from 'node:zlib';

function extractTextFromDocxBuffer(buf: Buffer): string {
  // Minimal ZIP local-file-header scanner to read word/document.xml
  let offset = 0;
  while (offset + 30 < buf.length) {
    if (buf.readUInt32LE(offset) !== 0x04034b50) break;
    const compression = buf.readUInt16LE(offset + 8);
    const compressedSize = buf.readUInt32LE(offset + 18);
    const fileNameLen = buf.readUInt16LE(offset + 26);
    const extraLen = buf.readUInt16LE(offset + 28);
    const fileName = buf.toString('utf8', offset + 30, offset + 30 + fileNameLen);
    const dataStart = offset + 30 + fileNameLen + extraLen;
    const dataEnd = dataStart + compressedSize;

    if (fileName === 'word/document.xml' && dataEnd <= buf.length) {
      const rawData = buf.subarray(dataStart, dataEnd);
      const xml =
        compression === 8
          ? zlib.inflateRawSync(rawData).toString('utf8')
          : rawData.toString('utf8');
      return xml
        .replace(/<\/w:p>/g, '\n')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/\s+\n/g, '\n')
        .replace(/[ \t]{2,}/g, ' ')
        .trim();
    }
    if (compressedSize === 0 && compression === 0) break;
    offset = dataEnd;
  }
  return '';
}

function extractTextFromPdfBuffer(buf: Buffer): string {
  const raw = buf.toString('latin1');
  const chunks: string[] = [];

  // 1. Decompress FlateDecode streams if present
  const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match: RegExpExecArray | null;
  while ((match = streamRegex.exec(raw)) !== null) {
    const streamBytes = Buffer.from(match[1], 'latin1');
    let decoded = match[1];
    try {
      decoded = zlib.inflateSync(streamBytes).toString('latin1');
    } catch {
      // Not flate-compressed or partial stream; fall back to raw
    }

    // Extract text inside PDF Tj / TJ string literals (...)
    const textMatches = decoded.match(/\(([^()\\]{2,200})\)/g);
    if (textMatches) {
      for (const tm of textMatches) {
        const inner = tm.slice(1, -1).replace(/[^\x20-\x7E\n]/g, ' ').trim();
        if (inner.length >= 2) chunks.push(inner);
      }
    }
  }

  // 2. Fallback: extract any readable ASCII lines directly
  if (chunks.join(' ').trim().length < 40) {
    const ascii = raw
      .replace(/[^\x20-\x7E\r\n]/g, ' ')
      .replace(/[ \t]{2,}/g, ' ')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 3 && !l.startsWith('%') && !l.includes('endobj'));
    return ascii.join('\n');
  }

  return chunks.join(' ').replace(/\s{2,}/g, ' ').trim();
}

const KNOWN_SKILLS = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'Java', 'Kotlin',
  'Flutter', 'Dart', 'Swift', 'HTML', 'CSS', 'Tailwind CSS', 'SQL', 'PostgreSQL',
  'MySQL', 'MongoDB', 'Supabase', 'Firebase', 'Git', 'GitHub', 'Docker', 'AWS',
  'Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Canva', 'SEO', 'Google Ads',
  'Meta Ads', 'Content Marketing', 'Social Media', 'Analytics', 'C++', 'C#', 'PHP',
  'Laravel', 'Django', 'FastAPI', 'Express', 'REST API', 'GraphQL', 'UI/UX',
];

function parseResumeFields(text: string) {
  const normalized = text.replace(/\r/g, '\n');
  const lines = normalized
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  // Email
  const emailMatch = normalized.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0] : '';

  // Phone
  const phoneMatch = normalized.match(/(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{3,5}\)?[\s-]?)?\d{5,10}/g);
  const phone =
    (phoneMatch || [])
      .map((p) => p.replace(/[^\d+]/g, ''))
      .find((p) => p.replace(/\D/g, '').length >= 10 && p.replace(/\D/g, '').length <= 15) || '';

  // Portfolio / GitHub / LinkedIn URL
  const urlMatches = normalized.match(/https?:\/\/[^\s,)]+|(?:github\.com|linkedin\.com)\/[^\s,)]+/gi) || [];
  const rawUrl =
    urlMatches.find((u) => /github\.com/i.test(u)) ||
    urlMatches.find((u) => /linkedin\.com/i.test(u)) ||
    urlMatches[0] ||
    '';
  const portfolio = rawUrl && !rawUrl.startsWith('http') ? `https://${rawUrl}` : rawUrl;

  // Full Name heuristic: first clean header line with 2-4 alphabetic words
  let fullName = '';
  for (const line of lines.slice(0, 8)) {
    const cleaned = line.replace(/[^a-zA-Z\s]/g, ' ').replace(/\s+/g, ' ').trim();
    const words = cleaned.split(' ').filter(Boolean);
    if (
      words.length >= 2 &&
      words.length <= 4 &&
      words.every((w) => w.length >= 2) &&
      !/resume|curriculum|vitae|profile|summary|contact|email|phone/i.test(cleaned)
    ) {
      fullName = cleaned;
      break;
    }
  }

  // Location heuristic
  const cityMatch = normalized.match(
    /\b(Bengaluru|Bangalore|Mumbai|Delhi|New Delhi|Hyderabad|Pune|Chennai|Kolkata|Noida|Gurugram|Lalitpur|Kathmandu|Pokhara|Jaipur|Ahmedabad|Remote)\b(?:,\s*[A-Za-z\s]+)?/i
  );
  const location = cityMatch ? cityMatch[0].trim() : '';

  // Education / Major heuristic
  const eduLine = lines.find((l) =>
    /\b(B\.?Tech|B\.?E\.?|B\.?Sc|M\.?Tech|MCA|BCA|MBA|Bachelor|Master|Computer Science|Information Technology|Engineering|Software|Marketing|Design)\b/i.test(
      l
    )
  );
  const major = eduLine ? eduLine.slice(0, 120) : '';

  // Skills extraction
  const foundSkills = KNOWN_SKILLS.filter((skill) => {
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(normalized);
  });
  const tools = foundSkills.join(', ');

  // Experience level
  let experience = '';
  if (/\b([2-9]|[1-9]\d)\+?\s*(years?|yrs?)\b/i.test(normalized)) {
    experience = '2+ years';
  } else if (/\b1[\s-]*(to|-)?\s*2\s*(years?|yrs?)\b/i.test(normalized) || /\b1\+?\s*(year|yr)\b/i.test(normalized)) {
    experience = '1-2 years';
  } else if (text.trim().length > 80) {
    experience = 'Less than 1 year';
  }

  return {
    fullName,
    email,
    phone,
    location,
    portfolio,
    major,
    tools,
    experience,
    rawTextPreview: normalized.slice(0, 400),
  };
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const rawText = (formData.get('text') as string | null) || '';

    let extractedText = rawText.trim();

    if (file && file.size > 0) {
      const arrayBuf = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuf);
      const name = file.name.toLowerCase();

      if (name.endsWith('.txt')) {
        extractedText = buffer.toString('utf8');
      } else if (name.endsWith('.docx')) {
        extractedText = extractTextFromDocxBuffer(buffer);
      } else if (name.endsWith('.pdf')) {
        extractedText = extractTextFromPdfBuffer(buffer);
      } else {
        extractedText = buffer.toString('utf8').replace(/[^\x20-\x7E\r\n]/g, ' ');
      }
    }

    const parsed = parseResumeFields(extractedText);
    return NextResponse.json({
      success: true,
      parsed,
      hasText: extractedText.trim().length > 20,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to parse resume';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
