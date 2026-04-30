'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import type { Language } from '@/lib/i18n';

declare global {
  interface Window {
    pannellum: {
      viewer: (
        element: HTMLElement,
        config: unknown
      ) => {
        destroy: () => void;
        getScene: () => string;
        loadScene: (sceneId: string) => void;
        toggleFullscreen: () => void;
      };
    };
  }
}

interface SceneConfig {
  title?: string;
}

interface TourConfig {
  scenes?: Record<string, SceneConfig>;
}

interface PanoramaViewerProps {
  config: TourConfig;
  loadingLabel: string;
  roomLabel: string;
  lang: Language;
  hintLabel: string;
  contactLabel: string;
  callLabel: string;
  fullscreenLabel: string;
}

const SCENE_DOTS = {
  room1: { top: '32%', left: '35%' },
  room2: { top: '62%', left: '70%' }
} as const;

const CONTACT_PHONE = '972501234567';

export default function PanoramaViewer({
  config,
  loadingLabel,
  roomLabel,
  lang,
  hintLabel,
  contactLabel,
  callLabel,
  fullscreenLabel
}: PanoramaViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<ReturnType<typeof window.pannellum.viewer> | null>(null);
  const [currentRoom, setCurrentRoom] = useState('room1');
  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const sceneIds = useMemo(() => Object.keys(config.scenes ?? {}), [config.scenes]);

  useEffect(() => {
    const sceneFromQuery = searchParams.get('scene');
    if (sceneFromQuery && sceneIds.includes(sceneFromQuery)) {
      setCurrentRoom(sceneFromQuery);
    }
  }, [sceneIds, searchParams]);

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

      viewerRef.current = window.pannellum.viewer(containerRef.current, config);
      const syncScene = () => {
        const activeScene = viewerRef.current?.getScene();
        if (!activeScene) return;
        setCurrentRoom(activeScene);
        setIsLoading(false);
      };

      const interval = window.setInterval(syncScene, 300);
      syncScene();

      return () => {
        window.clearInterval(interval);
        viewerRef.current?.destroy();
        viewerRef.current = null;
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

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('scene', currentRoom);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [currentRoom, pathname, router, searchParams]);

  const goToScene = (sceneId: string) => {
    viewerRef.current?.loadScene(sceneId);
    setCurrentRoom(sceneId);
    setIsLoading(true);
  };

  return (
    <div className="space-y-3" dir={lang === 'he' ? 'rtl' : 'ltr'}>
      <div className="sticky top-3 z-30 rounded-2xl border border-white/15 bg-slate-950/70 p-3 text-slate-100 shadow-2xl backdrop-blur-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-base font-semibold">HaYarkon Residence · 4BR</h1>
            <p className="text-lg font-bold text-emerald-300">₪2,450,000</p>
            <p className="text-xs text-slate-300">Tel Aviv / Old North</p>
          </div>
          <LanguageSwitcher currentLang={lang} />
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
        {isLoading && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/45 text-white backdrop-blur-sm">
            <span className="animate-pulse text-sm">{loadingLabel}</span>
          </div>
        )}

        <p className="absolute left-3 top-3 z-10 rounded-full border border-white/20 bg-slate-900/70 px-3 py-1 text-xs text-slate-200 backdrop-blur-md">
          {hintLabel}
        </p>

        <div ref={containerRef} className="h-[65vh] min-h-[380px] w-full" />

        <div className="pointer-events-none absolute right-3 top-12 z-10 w-36 rounded-xl border border-white/20 bg-slate-900/70 p-2 backdrop-blur-md">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-300">Map</p>
          <div className="pointer-events-auto relative h-28 rounded-md border border-white/20 bg-gradient-to-br from-slate-700 to-slate-800">
            {sceneIds.map((sceneId) => (
              <button
                key={sceneId}
                type="button"
                onClick={() => goToScene(sceneId)}
                className={`absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${
                  currentRoom === sceneId ? 'border-white bg-emerald-400' : 'border-slate-300 bg-slate-500'
                }`}
                style={(SCENE_DOTS as Record<string, { top: string; left: string }>)[sceneId]}
                aria-label={`${roomLabel} ${sceneId}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="sticky bottom-3 z-30 rounded-2xl border border-white/15 bg-slate-950/75 p-3 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <a
            id="w4c1c0"
            href={`https://wa.me/${CONTACT_PHONE}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-xl bg-emerald-500 px-3 py-2 text-center text-sm font-semibold text-white"
          >
            {contactLabel}
          </a>
          <a href={`tel:+${CONTACT_PHONE}`} className="flex-1 rounded-xl bg-slate-700 px-3 py-2 text-center text-sm font-semibold text-slate-100">
            {callLabel}
          </a>
          <button
            type="button"
            onClick={() => viewerRef.current?.toggleFullscreen()}
            className="rounded-xl bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-100"
          >
            {fullscreenLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
