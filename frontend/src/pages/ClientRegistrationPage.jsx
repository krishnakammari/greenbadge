import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Calculator,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SERVICES, HYDERABAD_SERVICE_AREAS } from '../data/siteData';
import { apiRequest } from '../lib/api';
import { formatINR, buildWhatsAppLink } from '../lib/format';
import { usePageMeta } from '../hooks/usePageMeta';

const REQUEST_TYPES = ['Quotation', 'Demo', 'Consultation', 'Immediate Deployment'];

export function ClientRegistrationPage() {
  usePageMeta(
    'Client Registration & Quote',
    'Request a customized security guard quotation, site demo, or free consultation in Hyderabad with GreenBadge.'
  );
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[0].title;

  const [form, setForm] = useState({
    companyName: '',
    contactPerson: '',
    mobile: '',
    email: '',
    location: '',
    serviceType: initialService,
    guardsRequired: 4,
    requestType: 'Quotation',
    requirements: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.title === form.serviceType) || SERVICES[0],
    [form.serviceType]
  );

  const guardsCount = Math.max(1, Math.min(500, Number(form.guardsRequired) || 1));
  const estimatedMonthly = selectedService.rateINR * guardsCount;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/api/clients', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          guardsRequired: guardsCount,
        }),
      });
      setResult(data);
      window.scrollTo({ top: 180, behavior: 'smooth' });
    } catch (err) {
      setError(err.message || 'Could not submit your request. Please check the form.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-forest-50/40 min-h-screen">
      <PageHeader
        eyebrow="For Businesses & RWAs"
        title="Client Registration & Instant Quote"
        description="Request a tailored security quotation, schedule an on-site audit demo, or book a consultation with our Hyderabad operations team."
        breadcrumbs={[{ label: 'Client Registration' }]}
        image="/images/guard-corporate.jpg"
      />

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {result ? (
            <div className="rounded-3xl border border-emerald-300 bg-white p-8 shadow-lg sm:p-12 text-center max-w-3xl mx-auto">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-[#16A34A]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-charcoal-950 sm:text-3xl">
                Request Received!
              </h2>
              <p className="mt-2 text-charcoal-600">{result.message}</p>
              <div className="mt-6 inline-grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-2xl border border-forest-800/15 bg-forest-50 px-6 py-4 text-left">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-charcoal-500">
                    Reference ID
                  </p>
                  <p className="mt-0.5 font-mono text-xl font-extrabold text-forest-800">
                    {result.requestId}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-charcoal-500">
                    Indicative Estimate*
                  </p>
                  <p className="mt-0.5 text-xl font-extrabold text-charcoal-950">
                    {formatINR(result.estimatedMonthlyINR)}/mo
                  </p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={buildWhatsAppLink(
                    `Hello GreenBadge, I just submitted a client request (${result.requestId}) for ${form.guardsRequired} guards (${form.serviceType}).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-bold text-white hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" /> Fast-Track on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setForm({
                      companyName: '',
                      contactPerson: '',
                      mobile: '',
                      email: '',
                      location: '',
                      serviceType: SERVICES[0].title,
                      guardsRequired: 4,
                      requestType: 'Quotation',
                      requirements: '',
                    });
                  }}
                  className="rounded-xl border border-charcoal-200 bg-white px-5 py-3 text-sm font-semibold text-charcoal-800 hover:bg-charcoal-100 cursor-pointer"
                >
                  Submit Another Request
                </button>
                <Link
                  to="/"
                  className="rounded-xl bg-forest-800 px-5 py-3 text-sm font-bold text-white hover:bg-forest-700"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Form Column */}
              <div className="lg:col-span-8">
                <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm sm:p-9">
                  <div className="flex items-center gap-3 border-b border-charcoal-100 pb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 text-brass-500">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-xl font-extrabold text-charcoal-950">Organization & Requirement Details</h2>
                      <p className="text-xs text-charcoal-500">Quotation • Demo • Site Audit • Immediate Deployment</p>
                    </div>
                  </div>

                  {error && (
                    <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    {/* Request Type Pills */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-2">
                        What would you like to request? *
                      </label>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {REQUEST_TYPES.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm({ ...form, requestType: type })}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                              form.requestType === type
                                ? 'border-forest-800 bg-forest-800 text-white shadow-sm'
                                : 'border-charcoal-200 bg-white text-charcoal-700 hover:bg-forest-50'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Company / Organization Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.companyName}
                          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                          placeholder="e.g., Deccan Crest Apartments RWA"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Contact Person *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.contactPerson}
                          onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                          placeholder="e.g., Venkat Rao Challa"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Mobile Number (+91) *
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.mobile}
                          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                          placeholder="+91 98491 12034"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Business Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="facilities@company.in"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                        Site Location (Area / City) *
                      </label>
                      <input
                        type="text"
                        required
                        list="hyderabad-areas"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        placeholder="e.g., Kondapur, Hyderabad"
                        className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                      />
                      <datalist id="hyderabad-areas">
                        {HYDERABAD_SERVICE_AREAS.map((area) => (
                          <option key={area} value={`${area}, Hyderabad`} />
                        ))}
                      </datalist>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Type of Security Service *
                        </label>
                        <select
                          required
                          value={form.serviceType}
                          onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 bg-white px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Guards Required *
                        </label>
                        <input
                          type="number"
                          required
                          min={1}
                          max={500}
                          value={form.guardsRequired}
                          onChange={(e) => setForm({ ...form, guardsRequired: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                        Additional Requirements
                      </label>
                      <textarea
                        rows={4}
                        value={form.requirements}
                        onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                        placeholder="Shift preference (8-hr / 12-hr), lady guard requirement, supervisor needs, start date, or special notes..."
                        className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-forest-700 disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting ? 'Submitting Request...' : `Submit ${form.requestType} Request`}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </div>

              {/* Sticky INR Estimator */}
              <div className="lg:col-span-4 space-y-5">
                <div className="lg:sticky lg:top-28 space-y-5">
                  <div className="rounded-2xl bg-forest-950 p-6 text-white shadow-xl">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brass-500">
                      <Calculator className="h-4 w-4" />
                      Indicative Quote Estimator
                    </div>
                    <p className="mt-3 text-sm text-forest-100/80">{selectedService.title}</p>

                    <div className="mt-5 space-y-2.5 border-y border-white/10 py-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-forest-100/75">Indicative rate / guard</span>
                        <span className="font-semibold">{formatINR(selectedService.rateINR)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-forest-100/75">Number of guards</span>
                        <span className="font-semibold">× {guardsCount}</span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-[11px] uppercase tracking-widest text-forest-100/60">
                        Estimated Monthly Total*
                      </p>
                      <div className="mt-1 flex items-center gap-1 font-display text-3xl font-extrabold text-[#5cd19e]">
                        <IndianRupee className="h-6 w-6" />
                        {estimatedMonthly.toLocaleString('en-IN')}
                      </div>
                      <p className="mt-2 text-[11px] leading-relaxed text-forest-100/60">
                        *Sample indicative estimate (excl. GST). Final quote reflects exact shift hours, Telangana minimum wages, EPF/ESI & supervision scope.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-charcoal-200 bg-white p-6">
                    <div className="flex items-center gap-2 text-forest-800 font-bold text-sm">
                      <ShieldCheck className="h-5 w-5" /> What’s Included in Every Plan
                    </div>
                    <ul className="mt-3.5 space-y-2 text-xs text-charcoal-600">
                      <li>• Police-verified & 160-hr trained personnel</li>
                      <li>• Free site security risk audit before onboarding</li>
                      <li>• Monthly EPF / ESIC challan transparency</li>
                      <li>• 2-hour relief guard replacement SLA</li>
                      <li>• Surprise field officer night checks</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
