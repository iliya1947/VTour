'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Language, languages } from '@/lib/i18n';

export default function LanguageSwitcher({ currentLang }: { currentLang: Language }) {
  const pathname = usePathname();

  const pathWithoutLang = pathname.replace(/^\/(he|en|ru)/, '') || '/';

  return (
    <div className="flex items-center gap-2 text-sm font-semibold">
      {languages.map((lang) => (
        <Link
          key={lang}
          href={`/${lang}${pathWithoutLang === '/' ? '' : pathWithoutLang}`}
          className={`rounded-md border px-2 py-1 transition ${
            currentLang === lang
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
          }`}
        >
          {lang.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
