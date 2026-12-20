import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { COMPANY } from '../data/siteData';
import { buildWhatsAppLink } from '../lib/format';
import { apiRequest } from '../lib/api';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  usePageMeta('Contact Us', 'Contact GreenBadge Security Services in Madhapur, Hyderabad. Call our 24/7 control room, chat on WhatsApp, or send an enquiry online.');
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/api/contacts', {
        method: 'POST',
        body: JSON.stringify({ ...form, channel: 'Contact Form' }),
      });
      setResult(data);
      setForm({ name: '', mobile: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError(err.message || 'Could not submit your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Contact Us"
        title="Speak With Our Hyderabad Security Team"
        description="Whether you need an urgent quote, a site audit, compliance documents, or guard job guidance — our desk responds promptly."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-forest-950 p-7 text-white shadow-lg">
                <h2 className="text-xl font-bold">Hyderabad Headquarters</h2>
                <p className="mt-1 text-xs text-brass-500 font-semibold uppercase tracking-wider">
                  24/7 Control Room & Sales Desk
                </p>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#5cd19e] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Office Address</p>
                      <p className="mt-0.5 text-forest-100/80 leading-relaxed">{COMPANY.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#5cd19e] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Phone Numbers</p>
                      <p className="mt-0.5 text-forest-100/80">
                        <a href={COMPANY.phoneHref} className="hover:text-white">{COMPANY.phoneDisplay}</a> (24/7 Control Room)
                      </p>
                      <p className="text-forest-100/80">
                        <a href={COMPANY.mobileHref} className="hover:text-white">{COMPANY.mobileDisplay}</a> (Sales & Support)
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#5cd19e] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <p className="mt-0.5 text-forest-100/80">{COMPANY.email}</p>
                      <p className="text-forest-100/80">{COMPANY.careersEmail}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#5cd19e] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Operating Hours</p>
                      <p className="mt-0.5 text-forest-100/80">{COMPANY.hours}</p>
                    </div>
                  </li>
                </ul>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-bold text-white hover:bg-[#15803D] transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat Instantly on WhatsApp
                </a>
              </div>

              {/* Stylized Map Embed Card */}
              <div className="overflow-hidden rounded-2xl border border-charcoal-200 bg-forest-50">
                <iframe
                  title="GreenBadge Madhapur Hyderabad Map"
                  src="https://maps.google.com/maps?q=Madhapur,Hyderabad,Telangana&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm sm:p-9">
                <h2 className="text-2xl font-extrabold text-charcoal-950">Send Us a Message</h2>
                <p className="mt-1.5 text-sm text-charcoal-600">
                  Your enquiry is saved directly to our management desk and tracked with a ticket ID.
                </p>

                {result && (
                  <div className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50 p-5 text-emerald-950">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-[#16A34A] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Enquiry Submitted Successfully!</p>
                        <p className="mt-1 text-sm">{result.message}</p>
                        <p className="mt-2 text-xs font-mono font-bold text-forest-800">
                          Reference Ticket ID: {result.ticketId}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="mt-6 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g., Ramesh Kumar"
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
                        placeholder="+91 98490 12345"
                        className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.in"
                        className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="e.g., Apartment Security Enquiry"
                        className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your site location, requirements, or question..."
                      className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-6 py-3.5 text-sm font-bold text-white hover:bg-forest-700 disabled:opacity-60 transition-colors cursor-pointer sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Sending...' : 'Submit Enquiry'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
