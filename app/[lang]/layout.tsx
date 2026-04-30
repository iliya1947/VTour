import Link from 'next/link';
import { notFound } from 'next/navigation';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { Language, languages, isRtl } from '@/lib/i18n';

export default function LangLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  const { lang } = params;
  if (!(languages as readonly string[]).includes(lang)) notFound();

  const activeLang = lang as Language;

  return (
    <div dir={isRtl(activeLang) ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-950 text-slate-100">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <Link href={`/${activeLang}`} className="text-lg font-bold tracking-tight text-white">
            VTour
          </Link>
          <LanguageSwitcher currentLang={activeLang} />
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 pb-10 pt-24">{children}</main>
    </div>
  );
}
