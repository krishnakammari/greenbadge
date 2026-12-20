import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Building2,
  Home,
  Factory,
  Users,
  Clock,
  BadgeCheck,
  PhoneCall,
  MessageCircle,
  Star,
  MapPin,
  ChevronRight,
  UserPlus,
  Sparkles,
} from 'lucide-react';
import { Reveal, AnimatedCounter } from '../components/Reveal';
import {
  COMPANY,
  STATS,
  SERVICES,
  WHY_CHOOSE_FEATURES,
  TESTIMONIALS,
  FAQS,
  HYDERABAD_SERVICE_AREAS,
} from '../data/siteData';
import { formatINR, buildWhatsAppLink } from '../lib/format';
import { usePageMeta } from '../hooks/usePageMeta';

const SERVICE_ICONS = {
  residential: Home,
  corporate: Building2,
  industrial: Factory,
  commercial: ShieldCheck,
  events: Users,
  surveillance: Clock,
};

export function HomePage() {
  usePageMeta(
    'Home — Trusted Security Guard Services in Hyderabad',
    'GreenBadge delivers PSARA-ready, police-verified security guards for apartments, IT parks, corporate offices, industries, and events across Hyderabad, Telangana.'
  );

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-forest-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center lg:bg-[position:center_20%] opacity-40"
          style={{ backgroundImage: 'url(/images/hero-security.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/90 to-forest-900/55" />
        <div className="absolute inset-0 gb-grid-pattern opacity-60" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brass-500/45 bg-forest-900/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brass-500 backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5" />
              PSARA-Aligned • Police-Verified Personnel • Hyderabad
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Protecting Hyderabad’s{' '}
              <span className="text-[#5cd19e]">Homes, Offices & Industries</span>{' '}
              With Discipline.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-forest-100/85 sm:text-lg">
              GreenBadge deploys 160-hour trained, background-verified security guards backed by a 24/7 Madhapur control room, surprise night supervision, and 100% statutory EPF/ESI compliance.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/register/client"
                className="inline-flex items-center gap-2 rounded-xl bg-brass-500 px-6 py-3.5 text-sm font-bold text-charcoal-950 shadow-lg hover:bg-[#d8b45c] transition-all"
              >
                Request Free Quote / Audit
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register/guard"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
              >
                <UserPlus className="h-4 w-4 text-[#5cd19e]" />
                Apply as Security Guard
              </Link>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-[#16A34A]/20 px-5 py-3.5 text-sm font-semibold text-[#86efac] hover:bg-[#16A34A]/30 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-forest-100/80">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#5cd19e]" /> 24–72 Hr Deployment
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#5cd19e]" /> 2-Hr Relief Replacement
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#5cd19e]" /> Zero Hidden Charges
              </span>
            </div>
          </motion.div>

          {/* Hero Trust Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-10 lg:col-span-5 lg:mt-0"
          >
            <div className="rounded-2xl border border-white/15 bg-charcoal-950/80 p-6 backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-brass-500">
                    24/7 Operations Desk
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-white">Madhapur Command Center</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-[#5cd19e]">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e] animate-pulse" />
                  Live
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
                  <p className="text-2xl font-extrabold text-white">₹19,500</p>
                  <p className="mt-0.5 text-xs text-forest-100/70">Indicative monthly start*</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
                  <p className="text-2xl font-extrabold text-[#5cd19e]">160 Hrs</p>
                  <p className="mt-0.5 text-xs text-forest-100/70">Mandatory guard training</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
                  <p className="text-2xl font-extrabold text-white">100%</p>
                  <p className="mt-0.5 text-xs text-forest-100/70">EPF, ESI & KYC compliant</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
                  <p className="text-2xl font-extrabold text-brass-500">24/7</p>
                  <p className="mt-0.5 text-xs text-forest-100/70">Night patrol checks</p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-forest-800/80 px-4 py-3 border border-forest-600/50">
                <div className="flex items-center gap-2.5">
                  <PhoneCall className="h-4 w-4 text-brass-500" />
                  <div>
                    <p className="text-[11px] text-forest-100/75">Urgent Guard Deployment</p>
                    <a href={COMPANY.phoneHref} className="text-sm font-bold text-white hover:underline">
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="text-xs font-semibold text-brass-500 hover:text-white inline-flex items-center gap-1"
                >
                  Contact <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <p className="mt-3 text-[11px] text-forest-100/55">
                *Sample indicative pricing for demo; final quotes follow Telangana minimum wages & site audit.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="relative z-10 border-b border-charcoal-200 bg-forest-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left lg:border-l lg:first:border-l-0 lg:border-forest-800/15 lg:pl-6 lg:first:pl-0">
                <div className="font-display text-3xl font-extrabold text-forest-800 sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-xs font-medium text-charcoal-600 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST CREDENTIALS STRIP */}
      <section className="border-b border-charcoal-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-5 sm:px-6 lg:justify-between lg:px-8 text-xs font-semibold uppercase tracking-wider text-charcoal-600">
          {[
            'PSARA-Ready Processes',
            'Police Verified KYC',
            'ISO 9001:2015 Aligned',
            'EPF & ESIC Compliant',
            'Male & Lady Security Officers',
            'Ex-Servicemen Supervisors',
          ].map((badge) => (
            <span key={badge} className="inline-flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-forest-700" />
              {badge}
            </span>
          ))}
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Our Services</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal-950 sm:text-4xl">
                Tailored Security Solutions for Every Sector
              </h2>
              <p className="mt-3 text-charcoal-600">
                From serene residential communities in Kondapur to busy IT lobbies in HITEC City and industrial plants in Patancheru — we match the right guard profile to your site.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-800 hover:text-forest-600 shrink-0"
            >
              Explore All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] || ShieldCheck;
              return (
                <Reveal key={service.id} delay={idx * 0.06}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm hover:border-forest-700/40 hover:shadow-xl hover:shadow-forest-950/5 transition-all duration-300">
                    <div className="relative h-52 overflow-hidden bg-charcoal-100">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-forest-900/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        <Icon className="h-3.5 w-3.5 text-[#5cd19e]" />
                        {service.shortTitle}
                      </div>
                      <div className="absolute top-3 right-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-forest-800 shadow-sm">
                        From {formatINR(service.rateINR)}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-bold text-charcoal-950 group-hover:text-forest-800 transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-600">
                        {service.summary}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-charcoal-100 pt-4">
                        <Link
                          to={`/services#${service.slug}`}
                          className="text-sm font-semibold text-forest-800 hover:underline inline-flex items-center gap-1"
                        >
                          Details <ChevronRight className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/register/client?service=${encodeURIComponent(service.title)}`}
                          className="rounded-lg bg-forest-50 px-3 py-1.5 text-xs font-bold text-forest-800 hover:bg-forest-800 hover:text-white transition-colors"
                        >
                          Get Quote
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — DARK FOREST BAND */}
      <section className="relative overflow-hidden bg-forest-950 py-20 text-white">
        <div className="absolute inset-0 gb-grid-pattern opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-500">
                Why Choose GreenBadge
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Accountability You Can Verify Every Shift.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-forest-100/80 sm:text-base">
                Most agencies send guards and disappear until invoice day. GreenBadge pairs ex-servicemen discipline with modern digital oversight so your premises stay protected day and night.
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <img
                  src="/images/control-room.jpg"
                  alt="GreenBadge 24/7 Control Room Operations in Hyderabad"
                  className="h-64 w-full object-cover"
                  loading="lazy"
                />
                <div className="bg-charcoal-950/90 px-5 py-3.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">Live Supervision • Madhapur HQ</span>
                  <span className="text-[#5cd19e] font-semibold">QR Night Patrols</span>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_FEATURES.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-sm hover:border-brass-500/45 hover:bg-white/10 transition-all">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-forest-800 text-brass-500 border border-brass-500/30">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-forest-100/75">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE DEPLOY (4 STEPS) */}
      <section className="py-20 bg-forest-50 gb-grid-pattern-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">
              Simple Onboarding
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal-950 sm:text-4xl">
              From Enquiry to Deployment in 4 Clear Steps
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Free Site Audit', desc: 'Our field officer inspects entry points, blind spots, and shift load at your Hyderabad site.' },
              { step: '02', title: 'Custom Proposal (₹)', desc: 'Receive a transparent quote with Telangana wage compliance, EPF/ESI & GST clearly itemized.' },
              { step: '03', title: 'Verified Briefing', desc: 'Selected guards complete site-specific post orders, visitor app setup, and emergency protocol training.' },
              { step: '04', title: 'Go-Live & 24/7 Watch', desc: 'Digital attendance tracking, surprise night checks, and a 2-hour standby relief SLA kick in from Day 1.' },
            ].map((s, idx) => (
              <Reveal key={s.step} delay={idx * 0.08}>
                <div className="relative h-full rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm">
                  <span className="font-display text-4xl font-extrabold text-forest-800/15">
                    {s.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-charcoal-950">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DUAL ACTION SPLIT (CLIENTS VS GUARD CAREERS) */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-forest-900 p-8 text-white shadow-lg sm:p-10">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brass-500">
                    <Sparkles className="h-3.5 w-3.5" /> For Businesses & RWAs
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                    Need Reliable Guards for Your Premises?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest-100/80 sm:text-base">
                    Request a customized quotation, free risk consultation, or schedule an on-site demo with our operations team. Instant indicative INR calculator included.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to="/register/client"
                    className="inline-flex items-center gap-2 rounded-xl bg-brass-500 px-5 py-3 text-sm font-bold text-charcoal-950 hover:bg-[#d8b45c] transition-colors"
                  >
                    Client Registration / Quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-charcoal-200 bg-charcoal-950 p-8 text-white shadow-lg sm:p-10">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/20 px-3 py-1 text-xs font-semibold text-[#5cd19e]">
                    <UserPlus className="h-3.5 w-3.5" /> Zero Registration Fee
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                    Looking for a Security Guard Job?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-300 sm:text-base">
                    Join GreenBadge for on-time monthly salaries (₹16,500–₹34,000), EPF/ESI protection, free training, uniforms, and respectful career growth across Hyderabad.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to="/register/guard"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-bold text-white hover:bg-[#15803D] transition-colors"
                  >
                    Apply Online (Guard Form)
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/careers"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    View Openings
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS PREVIEW */}
      <section className="py-20 bg-charcoal-100/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">
                Client Trust
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal-950 sm:text-4xl">
                Trusted by Hyderabad’s Communities & Enterprises
              </h2>
            </div>
            <Link
              to="/testimonials"
              className="text-sm font-bold text-forest-800 hover:underline inline-flex items-center gap-1"
            >
              Read All Reviews <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((t, idx) => (
              <Reveal key={t.name} delay={idx * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm">
                  <div className="flex gap-1 text-brass-500">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal-700">
                    “{t.quote}”
                  </p>
                  <div className="mt-5 border-t border-charcoal-100 pt-4">
                    <p className="text-sm font-bold text-charcoal-950">{t.name}</p>
                    <p className="text-xs text-charcoal-500">{t.role}</p>
                    <p className="mt-0.5 text-xs font-medium text-forest-700">{t.company}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS & QUICK FAQ */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">
                Local Presence
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-charcoal-950">
                Serving Every Key Zone in Hyderabad
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                Dedicated field officers stationed across five Hyderabad corridors enable rapid response, surprise night audits, and dependable local supervision.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {HYDERABAD_SERVICE_AREAS.slice(0, 14).map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1 rounded-full border border-forest-800/15 bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800"
                  >
                    <MapPin className="h-3 w-3" />
                    {area}
                  </span>
                ))}
              </div>
              <Link
                to="/locations"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-forest-800 hover:underline"
              >
                View All Locations & Branch Offices <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">
                Quick Answers
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-charcoal-950">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 space-y-3">
                {FAQS.slice(0, 4).map((f) => (
                  <div
                    key={f.q}
                    className="rounded-xl border border-charcoal-200 bg-forest-50/40 p-5"
                  >
                    <h3 className="text-sm font-bold text-charcoal-950">{f.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{f.a}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/faq"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-forest-800 hover:underline"
              >
                Browse Complete FAQ <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
