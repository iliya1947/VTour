import Link from 'next/link';
import { getDictionary } from '@/lib/i18n';

export default function LandingPage({ params }: { params: { lang: string } }) {
  const t = getDictionary(params.lang);

  return (
    <section className="grid gap-8 py-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">{t.title}</h1>
        <p className="max-w-2xl text-slate-600 md:text-lg">{t.subtitle}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={`/${params.lang}/tour/demo`}
          className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-slate-700"
        >
          {t.viewDemo}
        </Link>
        <a
          href="mailto:hello@vtour.example"
          className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-slate-500"
        >
          {t.contact}
        </a>
      </div>
    </section>
  );
}
