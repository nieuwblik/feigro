import { ArrowRight, MapPin, CheckCircle2 } from 'lucide-react';
import { Link } from '@/lib/router-compat';
import { HeroSection } from '@/components/sections/HeroSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { ServiceCTA } from '@/components/sections/ServiceCTA';
import { SEOBreadcrumb } from '@/components/seo/SEOBreadcrumb';
import { Reviews } from '@/components/home/Reviews';
import { BlogSection } from '@/components/home/BlogSection';
import { FadeIn } from '@/components/ui/ParallaxImage';
import { projects } from '@/data/projects';
import { locations, type LocationPage } from '@/data/locations';
import fotoWerk from '@/assets/dakdekker-werk.webp';
import fotoReparatie from '@/assets/dakreparatie-werk.webp';
import fotoOnderhoud from '@/assets/dakonderhoud-werk.webp';
import fotoLekkage from '@/assets/lekkage-feitsma.webp';
import fotoSedum from '@/assets/sedum-dak.webp';
import fotoBrander from '@/assets/dakdekker-brander.webp';

const SERVICES: Record<string, { name: string; text: string }> = {
  daklekkage: { name: 'Daklekkage', text: 'Lek opsporen en vakkundig dichten, ook bij spoed.' },
  dakrenovatie: { name: 'Dakrenovatie', text: 'Het complete dakpakket vernieuwd, inclusief isolatie.' },
  dakonderhoud: { name: 'Dakonderhoud', text: 'Periodieke controle en schoonmaak voorkomt schade.' },
  dakisolatie: { name: 'Dakisolatie', text: 'Lagere energiekosten en een comfortabel binnenklimaat.' },
  dakreparatie: { name: 'Dakreparatie', text: 'Losse naden, blazen en scheuren snel hersteld.' },
  dakinspectie: { name: 'Dakinspectie', text: 'Een helder beeld van de staat van uw dak.' },
  'bitumen-dakbedekking': { name: 'Bitumen dakbedekking', text: 'Sterk, beloopbaar en tientallen jaren lekvrij.' },
  'epdm-dakbedekking': { name: 'EPDM dakbedekking', text: 'Licht, naadloos rubber voor platte daken.' },
  'dakbedekking-vervangen': { name: 'Dakbedekking vervangen', text: 'Oude laag eraf, nieuwe en betere laag erop.' },
  'vve-vastgoedbeheer': { name: 'VvE & vastgoedbeheer', text: 'Onderhoudsplannen en dakwerk voor complexen.' },
};

type WorkPhoto = { src: string; alt: string; position?: string };

const WORK_PHOTOS: WorkPhoto[] = [
  { src: fotoBrander, alt: 'Dakdekker van FEIGRO brandt bitumen dakbedekking op een plat dak', position: '50% 18%' },
  { src: fotoWerk, alt: 'FEIGRO dakdekkers aan het werk op een plat dak' },
  { src: fotoReparatie, alt: 'Reparatie van dakbedekking door FEIGRO' },
  { src: fotoOnderhoud, alt: 'Onderhoud aan een plat dak door FEIGRO' },
  { src: fotoLekkage, alt: 'Daklekkage verhelpen door FEIGRO' },
  { src: fotoSedum, alt: 'Sedumdak aangelegd door FEIGRO' },
];

function Label({ children }: { children: string }) {
  return (
    <span className="text-brand-green font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] block mb-6">
      {children}
    </span>
  );
}

export function LocationLanding({ location }: { location: LocationPage }) {
  const nearby = location.nearbyProjects
    .map((slug) => projects[slug])
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherLocations = locations.filter((l) => l.slug !== location.slug);

  return (
    <>
      <SEOBreadcrumb />
      <HeroSection
        title={location.h1}
        subtitle={location.heroSubtitle}
        ctaText=""
        ctaHref=""
        backgroundImage={location.heroImage}
        objectPosition={location.heroImagePosition}
      />

      {/* Intro + lokaal */}
      <section className="py-20 md:py-28 bg-white px-4 md:px-6">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
          <FadeIn>
            <Label>{`Dakdekker ${location.name}`}</Label>
            <h2 className="text-3xl md:text-4xl font-heading text-slate-900 uppercase tracking-tighter mb-8">
              {location.intro.heading}
            </h2>
            {location.intro.paragraphs.map((p) => (
              <p key={p} className="text-lg text-slate-600 leading-relaxed mb-5">{p}</p>
            ))}
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-2xl bg-feigro-dark text-white p-8 md:p-10 h-full">
              <h2 className="text-2xl md:text-3xl font-heading uppercase tracking-tighter mb-6">
                {location.local.heading}
              </h2>
              {location.local.paragraphs.map((p) => (
                <p key={p} className="text-white/75 leading-relaxed mb-5">{p}</p>
              ))}
              <h3 className="text-sm font-bold uppercase tracking-widest text-brand-green mt-8 mb-4">
                Werkgebied in {location.name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {location.areas.map((a) => (
                  <li key={a} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-sm">
                    <MapPin className="w-3.5 h-3.5 text-brand-green shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Diensten */}
      <section className="py-20 md:py-28 bg-slate-50 px-4 md:px-6">
        <div className="container mx-auto">
          <Label>Diensten</Label>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-slate-900 uppercase tracking-tighter mb-12">
            Dakdekken en service in <span className="text-brand-green italic">{location.name}</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {location.focusServices.map((slug) => {
              const s = SERVICES[slug];
              if (!s) return null;
              return (
                <Link
                  key={slug}
                  to={`/${slug}`}
                  className="group rounded-2xl bg-white border border-slate-200 p-7 hover:border-brand-green/40 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <CheckCircle2 className="w-8 h-8 text-brand-green mb-5" />
                  <h3 className="text-xl font-heading text-slate-900 uppercase mb-3">
                    {s.name} {location.name}
                  </h3>
                  <p className="text-slate-600 mb-6 grow">{s.text}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-green">
                    Meer info <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Foto's */}
      <section className="py-20 md:py-28 bg-white px-4 md:px-6">
        <div className="container mx-auto">
          <Label>Vakmanschap</Label>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-slate-900 uppercase tracking-tighter mb-12">
            Zo werken <span className="text-brand-green italic">wij</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 md:auto-rows-[280px] gap-4 md:gap-6">
            {WORK_PHOTOS.map((photo, i) => (
              <div
                key={photo.src}
                className={`overflow-hidden rounded-2xl aspect-square md:aspect-auto ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  style={photo.position ? { objectPosition: photo.position } : undefined}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projecten */}
      {nearby.length > 0 && (
        <section className="py-20 md:py-28 bg-slate-100 px-4 md:px-6">
          <div className="container mx-auto">
            <Label>Projecten</Label>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-slate-900 uppercase tracking-tighter mb-12">
              Projecten in de <span className="text-brand-green italic">regio</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {nearby.map((p) => (
                <Link
                  key={p.slug}
                  to={`/projecten/${p.slug}`}
                  className="group rounded-2xl overflow-hidden bg-white border border-slate-200 hover:border-brand-green/40 transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={p.imageAfter || p.images[0]}
                      alt={p.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
                      {p.category} · {p.location}
                    </span>
                    <h3 className="text-lg font-heading text-slate-900 uppercase mt-2 mb-2">{p.title}</h3>
                    <p className="text-slate-600 text-sm">{p.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Reviews />
      <BlogSection />

      <FAQSection
        faqs={location.faqs}
        title={`Vragen over dakwerk in ${location.name}`}
        titleHighlight={location.name}
      />

      {/* Andere plaatsen */}
      <section className="py-16 bg-white border-t border-slate-100 px-4 md:px-6">
        <div className="container mx-auto">
          <h2 className="text-2xl font-heading text-slate-900 uppercase tracking-tighter mb-6">
            Ook dakdekker in de buurt
          </h2>
          <ul className="flex flex-wrap gap-3">
            {otherLocations.map((l) => (
              <li key={l.slug}>
                <Link
                  to={`/dakdekker/${l.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-slate-700 hover:border-brand-green hover:text-brand-green transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" /> Dakdekker {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceCTA />
    </>
  );
}
