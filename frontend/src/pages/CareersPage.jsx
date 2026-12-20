import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  IndianRupee,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  UserPlus,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { JOB_OPENINGS, COMPANY } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function CareersPage() {
  usePageMeta('Careers', 'Apply for security guard, corporate officer, supervisor, CCTV operator, and event bouncer jobs in Hyderabad with PF, ESI & on-time salary.');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Careers at GreenBadge"
        title="Build a Respected Career in Security"
        description="Join one of Hyderabad’s fastest-growing security teams with on-time monthly bank salaries, EPF/ESIC benefits, free uniforms, and clear promotion pathways."
        breadcrumbs={[{ label: 'Careers' }]}
        image="/images/training-drill.jpg"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Zero Fee Notice */}
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 text-sm text-emerald-950">
            <ShieldAlert className="h-5 w-5 text-[#16A34A] shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold">Zero Recruitment Fee Policy:</strong> GreenBadge never charges any registration fee, training deposit, or commission from candidates. Always apply directly through this website or our Madhapur office.
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Open Roles */}
            <div className="lg:col-span-8 space-y-5">
              <h2 className="text-2xl font-extrabold text-charcoal-950">Open Positions in Hyderabad</h2>
              {JOB_OPENINGS.map((job, idx) => (
                <Reveal key={job.id} delay={idx * 0.05}>
                  <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm hover:border-forest-700/40 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-bold text-forest-800 border border-forest-800/15">
                          {job.type}
                        </span>
                        <h3 className="mt-2 text-xl font-bold text-charcoal-950">{job.title}</h3>
                      </div>
                      <Link
                        to={`/register/guard?role=${encodeURIComponent(job.title)}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-forest-800 px-4 py-2 text-xs font-bold text-white hover:bg-forest-700 transition-colors shrink-0"
                      >
                        Apply Now <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-charcoal-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-forest-700" />
                        {job.locations}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-forest-700" />
                        {job.shift}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-bold text-forest-800">
                        <IndianRupee className="h-3.5 w-3.5" />
                        {job.salary}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-charcoal-600">
                      <strong className="text-charcoal-800">Eligibility:</strong> {job.requirements}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Sidebar Benefits */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-forest-950 p-7 text-white shadow-lg">
                <UserPlus className="h-8 w-8 text-brass-500" />
                <h3 className="mt-4 text-xl font-bold">Quick Online Registration</h3>
                <p className="mt-2 text-sm text-forest-100/80">
                  Submit your details and passport photo in 2 minutes. Our recruitment desk calls shortlisted candidates within 24 hours.
                </p>
                <Link
                  to="/register/guard"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brass-500 px-5 py-3 text-sm font-bold text-charcoal-950 hover:bg-[#d8b45c]"
                >
                  Open Guard Registration Form <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-2xl border border-charcoal-200 bg-forest-50 p-6">
                <h3 className="text-base font-bold text-charcoal-950">Employee Benefits</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-charcoal-700">
                  {[
                    'Salary credited directly by 5th of every month',
                    'Full EPF, ESIC & statutory bonus coverage',
                    'Free uniforms, shoes & rain/winter gear',
                    'Free 160-hour induction & safety training',
                    'Overtime & festival shift incentives',
                    'Clear path to Supervisor & Field Officer roles',
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-forest-700 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-charcoal-200 bg-white p-6 text-sm text-charcoal-600">
                <h3 className="font-bold text-charcoal-950">Walk-In Interviews</h3>
                <p className="mt-2 leading-relaxed">{COMPANY.address}</p>
                <p className="mt-2 font-semibold text-forest-800">Mon – Sat: 10:00 AM to 4:00 PM</p>
                <p className="mt-1 text-xs">Bring Aadhaar card, 2 passport photos & educational certificates.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
