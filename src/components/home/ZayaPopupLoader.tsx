'use client';

import React, { useEffect, useState } from 'react';
import Script from 'next/script';

export default function ZayaPopupLoader() {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        if (window.location.pathname !== '/') return;
        const alreadyShown = sessionStorage.getItem('zaya_popup_shown');
        if (!alreadyShown) {
          sessionStorage.setItem('zaya_popup_shown', '1');
          setShouldLoad(true);
        }
      } catch {
        setShouldLoad(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  if (!shouldLoad) return null;

  return <Script src="/zaya-popup.js" strategy="afterInteractive" />;
}
