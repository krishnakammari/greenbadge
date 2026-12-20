import { Link } from 'react-router-dom';
import { Award, Heart, GraduationCap, Wallet, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { CULTURE_PILLARS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

const ICONS = [Wallet, GraduationCap, Heart, Award];

export function LifeAtGreenBadgePage() {
  usePageMeta('Life at GreenBadge', 'Explore GreenBadge employee culture, training academy drills, fair wages, welfare programs, and growth paths in Hyderabad.');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Life at GreenBadge"
        title="Dignity, Training & Pride in Every Uniform"
        description="A strong security force starts with how we treat our own people. See how GreenBadge invests in fair wages, skill growth, health camps, and team recognition."
        breadcrumbs={[{ label: 'Life at GreenBadge' }]}
        image="/images/training-drill.jpg"
      />

      {/* Culture Pillars */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CULTURE_PILLARS.map((pillar, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-charcoal-200 bg-forest-50/50 p-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forest-800 text-brass-500">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-charcoal-950">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{pillar.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academy & Activities */}
      <section className="py-16 bg-charcoal-100/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <img
                src="/images/training-drill.jpg"
                alt="Morning parade and drill session"
                className="h-80 w-full rounded-2xl object-cover shadow-lg"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Training Academy</p>
              <h2 className="mt-2 text-3xl font-extrabold text-charcoal-950">
                Daily Drills That Build Confidence & Posture
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                Every recruit starts at our Medchal training courtyard with physical conditioning, turnout drills, Telugu/Hindi/English courtesy phrases, and real-world gate simulations.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-charcoal-700">
                {['Morning squad parade & uniform inspection', 'Fire safety & emergency first-aid labs', 'Smartphone & visitor-app practical workshops', 'Quarterly refresher camps for deployed teams'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-forest-700 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <Reveal className="lg:order-2">
              <img
                src="/images/fire-safety.jpg"
                alt="Outdoor fire extinguisher drill"
                className="h-80 w-full rounded-2xl object-cover shadow-lg"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:order-1">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Welfare & Celebration</p>
              <h2 className="mt-2 text-3xl font-extrabold text-charcoal-950">
                Annual Awards, Festivals & Family Health Camps
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                From Sankranti and Diwali team gatherings to free annual health check-ups and Star Guard cash awards, we celebrate the dedication our team brings to Hyderabad every single night.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-bold text-white hover:bg-forest-700"
                >
                  Explore Open Roles <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/register/guard"
                  className="inline-flex items-center gap-2 rounded-xl border border-forest-800/30 bg-white px-5 py-3 text-sm font-semibold text-forest-800 hover:bg-forest-50"
                >
                  Apply as Guard
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
