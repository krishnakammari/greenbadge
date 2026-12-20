import { Link } from 'react-router-dom';
import { Star, Quote, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { TESTIMONIALS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function TestimonialsPage() {
  usePageMeta('Testimonials', 'Read reviews from Hyderabad gated communities, corporate IT parks, hospitals, and industrial managers protected by GreenBadge.');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Testimonials"
        title="Trusted by Clients Who Value Peace of Mind"
        description="Hear how apartment associations, IT workplace leaders, and industrial operations heads rate GreenBadge’s professionalism and accountability."
        breadcrumbs={[{ label: 'Testimonials' }]}
        image="/images/guard-residential.jpg"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 gap-4 rounded-2xl bg-forest-50 border border-forest-800/15 p-6 sm:grid-cols-3 text-center">
            <div>
              <div className="font-display text-3xl font-extrabold text-forest-800">4.9 / 5.0</div>
              <div className="text-xs font-medium text-charcoal-600 mt-1">Average Client Rating (Sample)</div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-forest-800">94%</div>
              <div className="text-xs font-medium text-charcoal-600 mt-1">Annual Contract Renewal Rate</div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-forest-800">185+</div>
              <div className="text-xs font-medium text-charcoal-600 mt-1">Satisfied Active Sites</div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={t.name} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-charcoal-200 bg-white p-7 shadow-sm hover:border-forest-700/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-brass-500">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-forest-800/15" />
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal-700">“{t.quote}”</p>
                  <div className="mt-6 border-t border-charcoal-100 pt-4">
                    <p className="text-sm font-bold text-charcoal-950">{t.name}</p>
                    <p className="text-xs text-charcoal-500">{t.role}</p>
                    <p className="mt-0.5 text-xs font-semibold text-forest-700">{t.company}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/register/client"
              className="inline-flex items-center gap-2 rounded-xl bg-forest-800 px-6 py-3.5 text-sm font-bold text-white hover:bg-forest-700"
            >
              Experience GreenBadge on Your Site <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
