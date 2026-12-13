import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, MapPin } from 'lucide-react';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServiceCTA } from '@/components/sections/ServiceCTA';
import { locations, type LocationPage } from '@/data/locations';
import { buildRouteHead } from '@/lib/route-head';
import { generateLocalBusinessSchema } from '@/lib/structured-data';
import heroImage from '@/assets/dakonderhoud-werk.webp';

const PROVINCES: LocationPage['province'][] = ['Noord-Holland', 'Flevoland', 'Utrecht'];

export const Route = createFileRoute('/werkgebieden')({
  head: () =>
    buildRouteHead({
      title: 'Werkgebieden | Dakdekker Noord-Holland & Flevoland',
      description:
        'Bekijk alle plaatsen waar FEIGRO als dakdekker actief is in Noord-Holland, Flevoland en Utrecht. Lekkage, renovatie en onderhoud bij u in de buurt.',
      canonicalUrl: '/werkgebieden',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Werkgebieden', href: '/werkgebieden' },
      ],
      structuredData: [generateLocalBusinessSchema()],
    }),
  component: WerkgebiedenPage,
});

function WerkgebiedenPage() {
  const groups = PROVINCES.map(province => ({
    province,
    items: locations.filter(l => l.province === province).sort((a, b) => a.name.localeCompare(b.name, 'nl')),
  })).filter(g => g.items.length > 0);

  return (
    <>
      <HeroSection
        title="Dakdekker in uw werkgebied"
        subtitle="Vanuit Enkhuizen werken wij in heel Noord-Holland, Flevoland en Utrecht. Kies uw plaats voor lokale informatie, projecten en veelgestelde vragen."
        ctaText=""
        ctaHref=""
        backgroundImage={heroImage}
      />
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-heading uppercase text-slate-900 mb-4">Alle werkgebieden</h2>
          <p className="text-slate-600 max-w-2xl mb-14">
            Staat uw plaats er niet tussen? Wij komen ook daarbuiten. Neem gerust contact op voor een inspectie of offerte.
          </p>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {groups.map(group => (
              <div key={group.province}>
                <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-brand-green mb-6">{group.province}</h3>
                <ul className="space-y-3">
                  {group.items.map(l => (
                    <li key={l.slug}>
                      <Link
                        to="/dakdekker/$plaats"
                        params={{ plaats: l.slug }}
                        className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 px-5 py-4 hover:border-brand-green transition-colors"
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <MapPin size={18} className="text-brand-green shrink-0" />
                          <span className="font-semibold text-slate-900 truncate">Dakdekker {l.name}</span>
                        </span>
                        <ArrowRight size={16} className="text-slate-400 group-hover:text-brand-green shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ServiceCTA />
    </>
  );
}
