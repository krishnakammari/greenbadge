import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  UserPlus,
  CheckCircle2,
  AlertCircle,
  X,
  ShieldCheck,
  MessageCircle,
  Camera,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { apiRequest } from '../lib/api';
import { buildWhatsAppLink } from '../lib/format';
import { usePageMeta } from '../hooks/usePageMeta';

const EDUCATION_OPTIONS = [
  '8th Pass',
  '10th Pass (SSC)',
  '12th Pass (Intermediate)',
  'ITI / Diploma',
  'Graduate (B.A / B.Com / B.Sc / B.Tech)',
  'Post Graduate',
];

const EXPERIENCE_OPTIONS = [
  'Fresher (0 Years)',
  '1 – 2 Years',
  '3 – 5 Years',
  '6 – 10 Years',
  '10+ Years (Senior / Ex-Servicemen)',
];

const PREFERRED_LOCATIONS = [
  'HITEC City / Madhapur',
  'Gachibowli / Financial District',
  'Kondapur / Kokapet',
  'Kukatpally / Miyapur',
  'Jubilee Hills / Banjara Hills',
  'Secunderabad / Begumpet',
  'Uppal / LB Nagar',
  'Patancheru / Jeedimetla',
  'Shamshabad / Airport Corridor',
  'Anywhere in Hyderabad',
];

const initialForm = {
  fullName: '',
  mobile: '',
  email: '',
  age: '',
  address: '',
  city: 'Hyderabad',
  education: '',
  experience: '',
  preferredLocation: '',
};

export function GuardRegistrationPage() {
  usePageMeta(
    'Security Guard Registration',
    'Apply online for security guard jobs in Hyderabad with GreenBadge. Upload your passport photo — zero registration fee.'
  );
  const [searchParams] = useSearchParams();
  const roleHint = searchParams.get('role') || '';

  const [form, setForm] = useState(initialForm);
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Photo must be smaller than 5 MB.');
      return;
    }
    setError('');
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v).trim()));
      if (photo) fd.append('photo', photo);

      const data = await apiRequest('/api/guards', {
        method: 'POST',
        body: fd,
      });

      setResult(data);
      setForm(initialForm);
      setPhoto(null);
      setPhotoPreview('');
      window.scrollTo({ top: 180, behavior: 'smooth' });
    } catch (err) {
      setError(err.message || 'Could not submit application. Please check all fields.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-forest-50/40 min-h-screen">
      <PageHeader
        eyebrow="Guard Recruitment • Zero Fee"
        title="Security Guard Registration"
        description={
          roleHint
            ? `Applying for: ${roleHint}. Complete the form below with your details and passport photo.`
            : 'Join GreenBadge for on-time salaries, EPF/ESIC benefits, free uniforms, and respectful career growth across Hyderabad.'
        }
        breadcrumbs={[{ label: 'Careers', to: '/careers' }, { label: 'Guard Registration' }]}
        image="/images/training-drill.jpg"
      />

      <section className="py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {result ? (
            <div className="rounded-3xl border border-emerald-300 bg-white p-8 shadow-lg sm:p-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-[#16A34A]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-charcoal-950 sm:text-3xl">
                Application Submitted Successfully!
              </h2>
              <p className="mt-2 text-charcoal-600 max-w-lg mx-auto">{result.message}</p>
              <div className="mt-6 inline-block rounded-xl border border-forest-800/20 bg-forest-50 px-6 py-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-500">
                  Your Application ID
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-forest-800">
                  {result.applicationId}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={buildWhatsAppLink(
                    `Hello GreenBadge HR, I submitted my security guard application. Application ID: ${result.applicationId}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-bold text-white hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" /> Notify HR on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="rounded-xl border border-charcoal-200 bg-white px-5 py-3 text-sm font-semibold text-charcoal-800 hover:bg-charcoal-100 cursor-pointer"
                >
                  Submit Another Application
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
              <div className="lg:col-span-8">
                <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm sm:p-9">
                  <div className="flex items-center gap-3 border-b border-charcoal-100 pb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 text-brass-500">
                      <UserPlus className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-xl font-extrabold text-charcoal-950">Candidate Details</h2>
                      <p className="text-xs text-charcoal-500">All fields marked * are required • Valid Indian +91 mobile</p>
                    </div>
                  </div>

                  {error && (
                    <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="e.g., Srinivasulu Naidu"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Mobile Number (+91) *
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.mobile}
                          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                          placeholder="+91 98482 31045"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="candidate@example.in"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Age (18–60) *
                        </label>
                        <input
                          type="number"
                          required
                          min={18}
                          max={60}
                          value={form.age}
                          onChange={(e) => setForm({ ...form, age: e.target.value })}
                          placeholder="28"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Current Address *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.address}
                          onChange={(e) => setForm({ ...form, address: e.target.value })}
                          placeholder="H.No, Street, Colony / Area"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          City / District *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="Hyderabad"
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Education Qualification *
                        </label>
                        <select
                          required
                          value={form.education}
                          onChange={(e) => setForm({ ...form, education: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 bg-white px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        >
                          <option value="">Select qualification</option>
                          {EDUCATION_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                          Work Experience *
                        </label>
                        <select
                          required
                          value={form.experience}
                          onChange={(e) => setForm({ ...form, experience: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-charcoal-200 bg-white px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                        >
                          <option value="">Select experience</option>
                          {EXPERIENCE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                        Preferred Job Location *
                      </label>
                      <select
                        required
                        value={form.preferredLocation}
                        onChange={(e) => setForm({ ...form, preferredLocation: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-charcoal-200 bg-white px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                      >
                        <option value="">Select preferred zone in Hyderabad</option>
                        {PREFERRED_LOCATIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    {/* Photo Upload */}
                    <div className="pt-2">
                      <div className="rounded-2xl border-2 border-dashed border-charcoal-200 bg-forest-50/40 p-5">
                        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-2">
                          Passport Photo (JPG / PNG / WEBP, max 5MB)
                        </label>
                        {photoPreview ? (
                          <div className="flex items-center gap-4">
                            <img
                              src={photoPreview}
                              alt="Preview"
                              className="h-20 w-20 rounded-xl object-cover border border-charcoal-200"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-charcoal-800">{photo?.name}</p>
                              <button
                                type="button"
                                onClick={() => {
                                  setPhoto(null);
                                  setPhotoPreview('');
                                }}
                                className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-rose-600 cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" /> Remove photo
                              </button>
                            </div>
                          </div>
                        ) : (
                          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl py-5 text-center hover:bg-forest-50 transition-colors">
                            <Camera className="h-7 w-7 text-forest-700" />
                            <span className="mt-2 text-xs font-semibold text-forest-800">
                              Click to upload passport photo
                            </span>
                            <span className="mt-0.5 text-[11px] text-charcoal-500">
                              Optional — clear front-facing photo recommended
                            </span>
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.webp"
                              onChange={handlePhotoChange}
                              className="sr-only"
                            />
                          </label>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-forest-700 disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      <UserPlus className="h-4 w-4" />
                      {submitting ? 'Submitting Application...' : 'Submit Guard Registration'}
                    </button>
                  </form>
                </div>
              </div>

              {/* Side Guide */}
              <div className="lg:col-span-4 space-y-5">
                <div className="rounded-2xl bg-forest-950 p-6 text-white">
                  <ShieldCheck className="h-7 w-7 text-brass-500" />
                  <h3 className="mt-3 text-lg font-bold">Why Join GreenBadge?</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-forest-100/85">
                    <li>• ₹16,500 – ₹34,000/month salary range</li>
                    <li>• On-time bank transfer by 5th of month</li>
                    <li>• EPF, ESIC & bonus protection</li>
                    <li>• Free tailored uniform & safety gear</li>
                    <li>• Zero registration or broker fee</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-charcoal-200 bg-white p-6 text-sm text-charcoal-600">
                  <h3 className="font-bold text-charcoal-950">Need Help Applying?</h3>
                  <p className="mt-2">
                    Call or WhatsApp our recruitment desk and our HR team will guide you in Telugu, Hindi, or English.
                  </p>
                  <a
                    href={buildWhatsAppLink('Hello GreenBadge HR, I need help registering for a security guard job in Hyderabad.')}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp HR Desk
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
