import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Clock,
  FileCheck2,
  Flame,
  Smartphone,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { WHY_CHOOSE_FEATURES } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

const COMPARISON = [
  { metric: 'Police & Aadhaar KYC Verification', greenbadge: true, typical: 'Often skipped' },
  { metric: '160-Hr Classroom + Field Training', greenbadge: true, typical: 'Minimal or none' },
  { metric: 'Timely Monthly EPF & ESIC Challans', greenbadge: true, typical: 'Frequently delayed' },
  { metric: '2-Hour Relief Replacement SLA', greenbadge: true, typical: 'Next day / unmanned' },
  { metric: '24/7 Control Room & Surprise Night Checks', greenbadge: true, typical: 'Rare supervision' },
  { metric: 'Digital Attendance & Monthly Reports', greenbadge: true, typical: 'Paper register only' },
];

export function WhyChooseUsPage() {
  usePageMeta('Why Choose Us', 'Discover how GreenBadge outperforms unverified agencies through PSARA-aligned training, statutory transparency, and rapid relief SLAs.');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Why Choose GreenBadge"
        title="Security Built on Discipline, Not Empty Promises"
        description="See the operational, legal, and training safeguards that separate GreenBadge from unorganized local watchman suppliers."
        breadcrumbs={[{ label: 'Why Choose Us' }]}
        image="/images/control-room.jpg"
      />

      {/* 6 Core Pillars */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((f, idx) => (
              <Reveal key={f.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-charcoal-200 bg-white p-7 shadow-sm hover:border-forest-700/40 transition-colors">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-800 border border-forest-800/15">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-charcoal-950">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{f.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Training Breakdown */}
      <section className="py-16 bg-forest-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-500">
                160-Hour Training Standard
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Every Guard Trains Before Ever Wearing the Badge
              </h2>
              <div className="mt-8 space-y-4">
                {[
                  { icon: Clock, title: '100 Hours Classroom Curriculum', desc: 'Gate documentation, visitor etiquette, conflict de-escalation, legal boundaries, and report writing.' },
                  { icon: Flame, title: '60 Hours Field & Safety Drills', desc: 'Parade turn-out, physical fitness, PASS fire extinguisher use, evacuation leadership, and CPR basics.' },
                  { icon: Smartphone, title: 'Digital App Readiness', desc: 'Training on QR patrol scanning, MyGate/NoBrokerHood visitor approvals, and incident photo alerts.' },
                  { icon: FileCheck2, title: 'Ongoing Site Refresher Checks', desc: 'Monthly on-site drills and surprise supervisor evaluations to keep standards sharp.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 rounded-xl bg-white/5 border border-white/10 p-4">
                    <item.icon className="h-5 w-5 text-brass-500 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-forest-100/75">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <img
                src="/images/fire-safety.jpg"
                alt="Fire extinguisher safety training session"
                className="w-full rounded-2xl object-cover shadow-2xl border border-white/10"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-forest-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <h2 className="text-3xl font-extrabold text-charcoal-950">
              GreenBadge vs. Typical Unorganized Agency
            </h2>
            <p className="mt-2 text-sm text-charcoal-600">
              Why leading Hyderabad apartment associations and IT parks prefer structured compliance.
            </p>
          </Reveal>

          <Reveal className="mt-10 overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-charcoal-950 text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold">Operational Benchmark</th>
                  <th className="px-5 py-4 font-semibold text-[#5cd19e]">GreenBadge</th>
                  <th className="px-5 py-4 font-semibold text-charcoal-300">Typical Local Vendor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-100">
                {COMPARISON.map((row) => (
                  <tr key={row.metric}>
                    <td className="px-5 py-4 font-medium text-charcoal-900">{row.metric}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-forest-800">
                        <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> Guaranteed
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-charcoal-500">
                        <XCircle className="h-4 w-4 text-rose-500" /> {row.typical}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <div className="mt-10 text-center">
            <Link
              to="/register/client"
              className="inline-flex items-center gap-2 rounded-xl bg-forest-800 px-6 py-3.5 text-sm font-bold text-white hover:bg-forest-700 transition-colors"
            >
              Book a Free Security Audit <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
