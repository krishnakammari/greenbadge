import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Eye, HeartHandshake, ArrowRight, Award, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { TEAM_MEMBERS, STATS, COMPANY } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta('About Us', 'Learn about GreenBadge Security Services — our Hyderabad story, leadership team, mission, vision, and PSARA-aligned standards.');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="About GreenBadge"
        title="Raising the Standard of Private Security in Hyderabad"
        description="Founded with a commitment to dignified guard welfare and military-grade site discipline, GreenBadge protects families, businesses, and industries across Telangana."
        breadcrumbs={[{ label: 'About Us' }]}
        image="/images/training-drill.jpg"
      />

      {/* Company Story */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Our Story</p>
              <h2 className="mt-2 text-3xl font-extrabold text-charcoal-950 sm:text-4xl">
                Built on Trust, Training & Transparent Compliance
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                GreenBadge began in {COMPANY.founded} in Hyderabad with a simple observation: too many apartment associations and growing companies had to choose between overpriced multinational agencies or unverified local suppliers who missed shifts and skipped statutory compliance.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                Led by ex-servicemen and seasoned corporate operations leaders, we built a people-first security company combining 160-hour structured training, respectful on-time wages (with full EPF/ESIC), and responsive digital supervision out of our Madhapur 24/7 control room.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {STATS.map((s) => (
                  <div key={s.label} className="rounded-xl border border-charcoal-200 bg-forest-50 p-4">
                    <div className="font-display text-2xl font-extrabold text-forest-800">
                      {s.value.toLocaleString('en-IN')}{s.suffix}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-charcoal-600">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/images/guard-corporate.jpg"
                  alt="GreenBadge corporate officer in lobby"
                  className="h-64 w-full rounded-2xl object-cover shadow-md sm:h-72"
                />
                <img
                  src="/images/training-drill.jpg"
                  alt="GreenBadge morning training drill"
                  className="mt-8 h-64 w-full rounded-2xl object-cover shadow-md sm:h-72"
                />
              </div>
              <div className="mt-4 rounded-xl border border-forest-800/15 bg-forest-50 p-4 text-xs text-charcoal-700 flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-forest-800 shrink-0" />
                <span>
                  <strong>Placeholder Demo Info:</strong> All names, registration numbers, and metrics shown are sample dummy data ready to be updated with official GreenBadge credentials.
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-16 bg-forest-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                text: 'To deliver alert, courteous, and police-verified security personnel backed by rigorous training, digital oversight, and transparent statutory billing for every client in India.',
              },
              {
                icon: Eye,
                title: 'Our Vision',
                text: 'To become South India’s most trusted security services brand—known equally for client peace of mind and uplifting career dignity for every uniformed guard.',
              },
              {
                icon: HeartHandshake,
                title: 'Core Values',
                text: 'Integrity without compromise, disciplined alertness on every shift, empathy for residents and staff, and zero-tolerance accountability in compliance and attendance.',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-charcoal-200 bg-white p-7 shadow-sm">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forest-800 text-brass-500">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-charcoal-950">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-600">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Leadership</p>
            <h2 className="mt-2 text-3xl font-extrabold text-charcoal-950 sm:text-4xl">
              Experienced Leadership Driving Field Excellence
            </h2>
            <p className="mt-3 text-charcoal-600">
              Our management blends ex-defence leadership with modern HR, compliance, and corporate facility expertise.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm hover:border-forest-700/40 transition-colors">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-forest-900 font-display text-lg font-extrabold text-brass-500">
                    {member.name
                      .split(' ')
                      .slice(0, 2)
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-charcoal-950">{member.name}</h3>
                  <p className="text-sm font-semibold text-forest-700">{member.role}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-500">
                    <Award className="h-3.5 w-3.5 text-brass-600 shrink-0" />
                    {member.experience}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-600">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 rounded-2xl bg-forest-900 p-8 text-white flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <Users className="h-8 w-8 text-brass-500 shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold">Meet our team in person at Madhapur HQ</h3>
                <p className="mt-1 text-sm text-forest-100/80">
                  Book a consultation or visit our operations desk to inspect our compliance documentation and training curriculum.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brass-500 px-5 py-3 text-sm font-bold text-charcoal-950 hover:bg-[#d8b45c] shrink-0"
            >
              Schedule a Visit <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
