"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let hideTimer: ReturnType<typeof setTimeout>;
    let removeTimer: ReturnType<typeof setTimeout>;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      // visible for at least 700ms so it doesn't just flash
      const wait = Math.max(0, 700 - (performance.now() - start));
      hideTimer = setTimeout(() => {
        setDone(true);
        removeTimer = setTimeout(() => setRemoved(true), 500);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    const fallback = setTimeout(finish, 2000); // never block on slow images

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(fallback);
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div className={`zch-pre${done ? " zch-done" : ""}`} role="status" aria-label="Loading ZAYA CODE HUB">
      <style>{`
        .zch-pre{position:fixed;inset:0;z-index:9999;display:grid;place-content:center;justify-items:center;gap:18px;
          background:#f4f2ee;color:#111;
          transition:transform .5s cubic-bezier(.76,0,.24,1),visibility .5s;
          animation:zch-safety 0s 5s forwards}
        .zch-done{transform:translateY(-100%);visibility:hidden;pointer-events:none}
        .zch-mask{overflow:hidden}
        .zch-name{display:block;font-weight:600;font-size:clamp(24px,6vw,40px);line-height:1.2;letter-spacing:-.02em;
          animation:zch-rise .6s cubic-bezier(.2,.8,.2,1) both}
        .zch-line{width:100%;height:1px;background:#111;transform-origin:left;
          animation:zch-draw 1.4s cubic-bezier(.65,0,.35,1) both}
        @keyframes zch-rise{from{transform:translateY(100%)}to{transform:none}}
        @keyframes zch-draw{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        @keyframes zch-safety{to{visibility:hidden}}
        @media (prefers-reduced-motion:reduce){.zch-name,.zch-line{animation:none}.zch-pre{transition:none}}
      `}</style>
      <div className="zch-mask"><span className="zch-name">Zaya Code Hub</span></div>
      <div className="zch-line" />
    </div>
  );
}
