import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, IndianRupee, ShieldCheck, MessageCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SERVICES } from '../data/siteData';
import { formatINR, buildWhatsAppLink } from '../lib/format';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta('Security Services', 'Explore GreenBadge manned guarding for apartments, corporate offices, IT parks, industries, retail, events, and 24/7 CCTV monitoring in Hyderabad.');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Security Services"
        title="Comprehensive Protection Across Residential, Corporate & Industrial Sites"
        description="Every deployment is customized with site-specific post orders, verified personnel, roving supervision, and transparent INR billing aligned to Telangana labor standards."
        breadcrumbs={[{ label: 'Services' }]}
        image="/images/guard-industrial.jpg"
      />

      {/* Detailed Service Cards */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={service.id}>
                <div
                  id={service.slug}
                  className={`scroll-mt-28 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-3xl border border-charcoal-200 bg-white p-6 shadow-sm sm:p-8`}
                >
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="relative overflow-hidden rounded-2xl bg-charcoal-100">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-72 w-full object-cover sm:h-80"
                        loading="lazy"
                      />
                      <div className="absolute bottom-3 left-3 rounded-xl bg-forest-950/90 px-4 py-2 text-white backdrop-blur-sm">
                        <p className="text-[10px] uppercase tracking-widest text-brass-500 font-semibold">
                          Indicative Starting Rate*
                        </p>
                        <p className="text-lg font-extrabold">{formatINR(service.rateINR)}</p>
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 text-xs font-bold text-forest-800 border border-forest-800/15">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {service.shortTitle}
                    </span>
                    <h2 className="mt-3 text-2xl font-extrabold text-charcoal-950 sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-charcoal-700">
                          <CheckCircle2 className="h-4 w-4 text-forest-700 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-xs text-charcoal-500">
                      <strong className="text-charcoal-700">Ideal for:</strong> {service.idealFor}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        to={`/register/client?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-forest-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-forest-700 transition-colors"
                      >
                        Request Quote for This Service
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={buildWhatsAppLink(`Hi GreenBadge, I need a quote for ${service.title} in Hyderabad.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-charcoal-200 bg-charcoal-100/70 px-4 py-2.5 text-sm font-semibold text-charcoal-800 hover:bg-forest-50 transition-colors"
                      >
                        <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                        WhatsApp Quote
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Indicative INR Pricing Table */}
      <section className="py-16 bg-forest-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-forest-700">
              <IndianRupee className="h-3.5 w-3.5" /> Transparent Pricing Guide (Sample)
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-charcoal-950">
              Indicative Monthly Rates (INR)
            </h2>
            <p className="mt-2 text-sm text-charcoal-600">
              All rates below are indicative placeholder estimates per 8-hour guard shift per month. Exact quotes include Telangana minimum wage, EPF, ESIC, uniform, relief pool & GST breakups.
            </p>
          </Reveal>

          <Reveal className="mt-10 overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-forest-900 text-white">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Security Service Category</th>
                    <th className="px-5 py-4 font-semibold">Indicative Rate</th>
                    <th className="px-5 py-4 font-semibold">Billing Basis</th>
                    <th className="px-5 py-4 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-100">
                  {SERVICES.map((s) => (
                    <tr key={s.id} className="hover:bg-forest-50/50 transition-colors">
                      <td className="px-5 py-4 font-semibold text-charcoal-900">{s.title}</td>
                      <td className="px-5 py-4 font-bold text-forest-800">{formatINR(s.rateINR)}</td>
                      <td className="px-5 py-4 text-xs text-charcoal-500">{s.rateUnit}</td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          to={`/register/client?service=${encodeURIComponent(s.title)}`}
                          className="text-xs font-bold text-forest-800 hover:underline"
                        >
                          Calculate →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
