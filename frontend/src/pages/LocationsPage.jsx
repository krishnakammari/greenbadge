import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Shield, ArrowRight, Building } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { LOCATIONS, HYDERABAD_SERVICE_AREAS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function LocationsPage() {
  usePageMeta('Our Locations', 'GreenBadge branch offices and rapid-response security zones across Hyderabad, Telangana, and Andhra Pradesh.');
  const [activeZone, setActiveZone] = useState('All');

  const zones = ['All', ...new Set(LOCATIONS.map((l) => l.zone))];
  const filtered = activeZone === 'All' ? LOCATIONS : LOCATIONS.filter((l) => l.zone === activeZone);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Our Locations"
        title="Hyper-Local Supervision Across Hyderabad & Telangana"
        description="Strategically located zonal hubs keep our field officers, standby relief guards, and 24/7 response desks close to every client site."
        breadcrumbs={[{ label: 'Our Locations' }]}
        image="/images/hero-security.jpg"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Zone Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {zones.map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setActiveZone(z)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  activeZone === z
                    ? 'bg-forest-800 text-white shadow-sm'
                    : 'bg-forest-50 text-forest-800 hover:bg-forest-100'
                }`}
              >
                {z}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((loc, idx) => (
              <Reveal key={loc.city} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm hover:border-forest-700/40 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-800 shrink-0">
                      <Building className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-brass-100 px-3 py-1 text-[11px] font-bold text-brass-600">
                      {loc.guards}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-charcoal-950">{loc.city}</h3>
                  <p className="text-xs font-semibold text-forest-700 uppercase tracking-wider mt-0.5">
                    {loc.type}
                  </p>
                  <p className="mt-3 text-sm text-charcoal-600 leading-relaxed flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-forest-700 shrink-0 mt-0.5" />
                    <span>{loc.address}</span>
                  </p>
                  <p className="mt-2 text-sm font-medium text-charcoal-800 flex items-center gap-2">
                    <Phone className="h-4 w-4 text-forest-700 shrink-0" />
                    <a href={`tel:${loc.phone.replace(/\s+/g, '')}`} className="hover:underline">
                      {loc.phone}
                    </a>
                  </p>

                  <div className="mt-5 pt-4 border-t border-charcoal-100 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-500 mb-2">
                      Key Areas Covered
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {loc.areas.map((a) => (
                        <span
                          key={a}
                          className="rounded-md bg-charcoal-100 px-2 py-0.5 text-[11px] font-medium text-charcoal-700"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* All Service Neighborhoods */}
          <Reveal className="mt-16 rounded-2xl bg-forest-950 p-8 text-white sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brass-500">
                  <Shield className="h-4 w-4" /> Full Coverage
                </span>
                <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                  Don’t see your locality listed?
                </h2>
                <p className="mt-2 text-sm text-forest-100/80">
                  We cover all GHMC limits plus HMDA growth corridors and expanding Telangana / Andhra Pradesh cities for multi-guard deployments.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {HYDERABAD_SERVICE_AREAS.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-forest-100"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                to="/register/client"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brass-500 px-6 py-3.5 text-sm font-bold text-charcoal-950 hover:bg-[#d8b45c] shrink-0"
              >
                Check Coverage & Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
