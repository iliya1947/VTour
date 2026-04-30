import ListingsCatalog from '@/components/ListingsCatalog';
import listings from '@/data/listings.json';
import { getDictionary } from '@/lib/i18n';

export default function LandingPage({ params }: { params: { lang: string } }) {
  const t = getDictionary(params.lang);

  return (
    <ListingsCatalog
      listings={listings}
      lang={params.lang}
      labels={{
        viewTour: t.viewTour,
        noData: t.noData,
        catalogTitle: t.catalogTitle,
        catalogSubtitle: t.catalogSubtitle
      }}
    />
  );
}
