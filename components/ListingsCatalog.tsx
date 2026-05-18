'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

type Listing = {
  id: string;
  title: Record<string, string>;
  price: number;
  city: string;
  preview: string;
};

type Labels = {
  viewTour: string;
  noData: string;
  catalogTitle: string;
  catalogSubtitle: string;
};

const currencyFormatter = new Intl.NumberFormat('he-IL', {
  style: 'currency',
  currency: 'ILS',
  maximumFractionDigits: 0
});

export default function ListingsCatalog({
  listings,
  lang,
  labels
}: {
  listings: Listing[];
  lang: string;
  labels: Labels;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 550);
    return () => clearTimeout(timer);
  }, []);

  const cards = useMemo(() => {
    return listings.map((listing) => ({
      ...listing,
      localizedTitle: listing.title[lang] ?? listing.title.en ?? listing.title.he
    }));
  }, [listings, lang]);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{labels.catalogTitle}</h1>
        <p className="max-w-2xl text-sm text-slate-300 md:text-base">{labels.catalogSubtitle}</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
              <div className="h-32 animate-pulse bg-slate-800 md:h-44" />
              <div className="space-y-3 p-4">
                <div className="h-4 w-3/4 animate-pulse rounded bg-slate-800" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-slate-800" />
                <div className="h-10 animate-pulse rounded-xl bg-slate-800" />
              </div>
            </div>
          ))}
        </div>
      ) : cards.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-8 text-center text-slate-300">
          {labels.noData}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {cards.map((listing) => (
            <Link
              key={listing.id}
              href={`/${lang}/tour/${listing.id}`}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-slate-600 hover:shadow-black/30"
            >
              <div className="relative h-32 overflow-hidden md:h-44">
                <Image
                  src={listing.preview}
                  alt={listing.localizedTitle}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
              <div className="space-y-3 p-4">
                <h2 className="line-clamp-2 text-sm font-semibold text-white md:text-base">{listing.localizedTitle}</h2>
                <p className="text-sm font-bold text-emerald-300">{currencyFormatter.format(listing.price)}</p>
                <p className="text-xs text-slate-400 md:text-sm">{listing.city}</p>
                <span className="inline-flex w-full items-center justify-center rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-900 transition group-hover:bg-emerald-300">
                  {labels.viewTour}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
