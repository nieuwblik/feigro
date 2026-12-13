import { createFileRoute, notFound } from '@tanstack/react-router';
import { LocationLanding } from '@/components/location/LocationLanding';
import { getLocation } from '@/data/locations';
import { buildRouteHead } from '@/lib/route-head';
import { generateLocalBusinessSchema, generateServiceSchema } from '@/lib/structured-data';

export const Route = createFileRoute('/dakdekker/$plaats')({
  loader: ({ params }) => {
    const location = getLocation(params.plaats);
    if (!location) throw notFound();
    return { slug: location.slug };
  },
  head: ({ loaderData }) => {
    const location = loaderData ? getLocation(loaderData.slug) : undefined;
    if (!location) {
      return buildRouteHead({ title: 'Plaats niet gevonden', canonicalUrl: '/', noindex: true, autoSchema: false });
    }
    const path = `/dakdekker/${location.slug}`;
    return buildRouteHead({
      title: location.seoTitle,
      description: location.seoDescription,
      canonicalUrl: path,
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Werkgebieden', href: '/werkgebieden' },
        { label: `Dakdekker ${location.name}`, href: path },
      ],
      structuredData: [
        generateLocalBusinessSchema(),
        generateServiceSchema({
          name: `Dakdekker ${location.name}`,
          description: location.seoDescription,
          url: path,
          serviceType: 'Dakdekker',
        }),
      ],
    });
  },
  component: PlaatsPage,
  notFoundComponent: () => (
    <div className="py-40 text-center">
      <h1 className="text-3xl font-heading uppercase">Deze plaats staat nog niet op de site</h1>
    </div>
  ),
  errorComponent: () => (
    <div className="py-40 text-center">
      <h1 className="text-3xl font-heading uppercase">Er ging iets mis</h1>
    </div>
  ),
});

function PlaatsPage() {
  const { slug } = Route.useLoaderData();
  const location = getLocation(slug);
  if (!location) return null;
  return <LocationLanding location={location} />;
}
