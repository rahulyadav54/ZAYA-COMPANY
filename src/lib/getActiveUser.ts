import { supabase } from '@/lib/supabaseClient';

export async function getActiveUser() {
  try {
    // Fast local session check first (avoids redundant network roundtrips on every navigation)
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) return session.user;

    const { data: { user } } = await supabase.auth.getUser();
    if (user) return user;
  } catch (e) {
    console.warn('supabase.auth check notice:', e);
  }

  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('zaya_intern_session');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.user) return parsed.user;
      }
    } catch (e) {
      console.warn('localStorage zaya_intern_session parse notice:', e);
    }
  }

  return null;
}
