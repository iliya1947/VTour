'use client';

import { useEffect, useRef, useState } from 'react';
import type { Language } from '@/lib/i18n';

declare global {
  interface Window {
    pannellum: {
      viewer: (element: HTMLElement, config: unknown) => { destroy: () => void; getScene: () => string };
    };
  }
}

interface PanoramaViewerProps {
  config: unknown;
  loadingLabel: string;
  roomLabel: string;
  lang: Language;
}

export default function PanoramaViewer({ config, loadingLabel, roomLabel, lang }: PanoramaViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [currentRoom, setCurrentRoom] = useState('room1');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const cssId = 'pannellum-css';
    if (!document.getElementById(cssId)) {
      const link = document.createElement('link');
      link.id = cssId;
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css';
      document.head.appendChild(link);
    }

    const initViewer = () => {
      if (!containerRef.current || !window.pannellum) return;

      const viewer = window.pannellum.viewer(containerRef.current, config);
      const syncScene = () => {
        setCurrentRoom(viewer.getScene());
        setIsLoading(false);
      };

      const interval = window.setInterval(syncScene, 300);
      syncScene();

      return () => {
        window.clearInterval(interval);
        viewer.destroy();
      };
    };

    if (!window.pannellum) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js';
      script.async = true;
      script.onload = () => {
        setTimeout(() => {
          initViewer();
        }, 120);
      };
      document.body.appendChild(script);
    } else {
      return initViewer();
    }
  }, [config]);

  return (
    <div className="space-y-3" dir={lang === 'he' ? 'rtl' : 'ltr'}>
      <div className="flex items-center justify-between rounded-lg bg-white px-4 py-2 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700">
          {roomLabel}: <span className="text-slate-900">{currentRoom}</span>
        </h2>
      </div>
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/30 text-white backdrop-blur-sm">
            <span className="animate-pulse text-sm">{loadingLabel}</span>
          </div>
        )}
        <div ref={containerRef} className="h-[65vh] min-h-[360px] w-full" />
      </div>
    </div>
  );
}
