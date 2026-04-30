import { notFound } from 'next/navigation';
import PanoramaViewer from '@/components/PanoramaViewer';
import { getDictionary } from '@/lib/i18n';
import demoTour from '@/data/demo-tour.json';
import listings from '@/data/listings.json';

export default function TourPage({ params }: { params: { lang: string; id: string } }) {
  const listingIds = new Set(listings.map((item) => item.id));
  const isDemoRoute = params.id === 'demo';
  const isListingRoute = listingIds.has(params.id);

  if (!isDemoRoute && !isListingRoute) notFound();
  const t = getDictionary(params.lang);

  return (
    <section>
      <PanoramaViewer
        config={demoTour}
        loadingLabel={t.loading}
        roomLabel={t.roomLabel}
        lang={params.lang as any}
        hintLabel={t.hint}
        contactLabel={t.contact}
        callLabel={t.call}
        fullscreenLabel={t.fullscreen}
      />
    </section>
  );
}
