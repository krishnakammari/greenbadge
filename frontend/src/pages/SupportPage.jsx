import { useState } from 'react';
import { PhoneCall, MessageCircle, Mail, Headphones, Clock, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { COMPANY } from '../data/siteData';
import { buildWhatsAppLink } from '../lib/format';
import { apiRequest } from '../lib/api';
import { usePageMeta } from '../hooks/usePageMeta';

export function SupportPage() {
  usePageMeta('Customer Support', '24/7 GreenBadge control room helpline, WhatsApp support desk, relief guard requests, and escalation matrix in Hyderabad.');
  const [form, setForm] = useState({ name: '', mobile: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/api/contacts', {
        method: 'POST',
        body: JSON.stringify({ ...form, channel: 'Support Desk' }),
      });
      setResult(data);
      setForm({ name: '', mobile: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError(err.message || 'Could not raise support ticket.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Customer Support"
        title="24/7 Help Desk & Control Room Support"
        description="Immediate assistance for active clients requiring relief guards, incident escalation, billing copies, or WhatsApp callbacks."
        breadcrumbs={[{ label: 'Customer Support' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Quick Support Channels */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-14">
            <div className="rounded-2xl border border-charcoal-200 bg-forest-50 p-6">
              <PhoneCall className="h-7 w-7 text-forest-800" />
              <h3 className="mt-4 text-lg font-bold text-charcoal-950">24/7 Control Room</h3>
              <p className="mt-1 text-sm text-charcoal-600">For urgent post coverage, night checks & relief guards.</p>
              <a href={COMPANY.phoneHref} className="mt-4 inline-block text-lg font-extrabold text-forest-800 hover:underline">
                {COMPANY.phoneDisplay}
              </a>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
              <MessageCircle className="h-7 w-7 text-[#16A34A]" />
              <h3 className="mt-4 text-lg font-bold text-charcoal-950">WhatsApp Help Desk</h3>
              <p className="mt-1 text-sm text-charcoal-600">Fast responses for shift updates, invoices & quotes.</p>
              <a
                href={buildWhatsAppLink('Hi GreenBadge Support Desk, I need assistance with my security service.')}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D]"
              >
                Open WhatsApp Chat
              </a>
            </div>
            <div className="rounded-2xl border border-charcoal-200 bg-white p-6">
              <Mail className="h-7 w-7 text-forest-800" />
              <h3 className="mt-4 text-lg font-bold text-charcoal-950">Billing & Compliance Desk</h3>
              <p className="mt-1 text-sm text-charcoal-600">Request GST invoices, EPF/ESI challans & KYC packets.</p>
              <a href={`mailto:${COMPANY.supportEmail}`} className="mt-4 inline-block text-sm font-bold text-forest-800 hover:underline">
                {COMPANY.supportEmail}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Support Ticket Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Headphones className="h-5 w-5 text-forest-800" />
                  <h2 className="text-xl font-extrabold text-charcoal-950">Raise a Support Ticket</h2>
                </div>
                <p className="mt-1 text-sm text-charcoal-600">
                  Logged directly in the GreenBadge admin help desk for tracked resolution.
                </p>

                {result && (
                  <div className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-950 flex gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-[#16A34A] shrink-0" />
                    <div>
                      <strong>Ticket Raised!</strong> Reference ID: <span className="font-mono font-bold">{result.ticketId}</span>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" /> {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Full Name / Site Name *"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Mobile (+91) *"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className="rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Issue / Request Subject *"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                    />
                  </div>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your request (site location, shift, urgency)..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-bold text-white hover:bg-forest-700 disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" /> {submitting ? 'Submitting...' : 'Submit Support Ticket'}
                  </button>
                </form>
              </div>
            </div>

            {/* Escalation Matrix */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-charcoal-950 p-7 text-white">
                <div className="flex items-center gap-2 text-brass-500 text-xs font-bold uppercase tracking-wider">
                  <Clock className="h-4 w-4" /> Escalation Matrix
                </div>
                <h3 className="mt-2 text-xl font-bold">Guaranteed Response Timelines</h3>
                <div className="mt-6 space-y-4 text-sm">
                  {[
                    { level: 'Level 1 — Control Room', sla: 'Immediate (< 15 min)', contact: COMPANY.phoneDisplay },
                    { level: 'Level 2 — Area Field Officer', sla: 'Within 1 hour (On-site)', contact: '+91 98490 55121' },
                    { level: 'Level 3 — Operations Head', sla: 'Within 4 business hours', contact: 'ops@greenbadge.in' },
                    { level: 'Level 4 — Managing Director', sla: 'Within 24 hours', contact: 'director@greenbadge.in' },
                  ].map((item) => (
                    <div key={item.level} className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="font-bold text-white">{item.level}</p>
                      <p className="text-xs text-[#5cd19e] mt-0.5">Target SLA: {item.sla}</p>
                      <p className="text-xs text-charcoal-300 mt-1">{item.contact}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
