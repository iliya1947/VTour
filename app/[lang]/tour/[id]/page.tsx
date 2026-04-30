import { notFound } from 'next/navigation';
import PanoramaViewer from '@/components/PanoramaViewer';
import { getDictionary } from '@/lib/i18n';
import demoTour from '@/data/demo-tour.json';

export default function TourPage({ params }: { params: { lang: string; id: string } }) {
  if (params.id !== 'demo') notFound();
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
