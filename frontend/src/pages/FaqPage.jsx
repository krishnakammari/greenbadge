import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search, MessageCircle, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FAQS } from '../data/siteData';
import { buildWhatsAppLink } from '../lib/format';
import { usePageMeta } from '../hooks/usePageMeta';

export function FaqPage() {
  usePageMeta('FAQ', 'Answers to common questions about hiring security guards, PSARA compliance, INR pricing, relief SLAs, and guard jobs at GreenBadge Hyderabad.');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = ['All', ...new Set(FAQS.map((f) => f.category))];
  const filtered = FAQS.filter((f) => {
    const matchCat = category === 'All' || f.category === category;
    const matchQ =
      !search.trim() ||
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Help & FAQ"
        title="Frequently Asked Questions"
        description="Straightforward answers on deployment speed, PSARA compliance, Telangana wage billing in INR, relief SLAs, and career applications."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <Search className="h-4 w-4 text-charcoal-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions (e.g., PSARA, pricing, lady guards, job fee)..."
              className="w-full rounded-xl border border-charcoal-200 bg-forest-50/40 py-3 pl-11 pr-4 text-sm focus:border-forest-700 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setOpenIndex(0);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-forest-800 text-white'
                    : 'bg-forest-50 text-forest-800 hover:bg-forest-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            {filtered.length === 0 ? (
              <div className="rounded-xl border border-charcoal-200 p-8 text-center text-sm text-charcoal-500">
                No matching questions found. Try another keyword or contact our support desk.
              </div>
            ) : (
              filtered.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen ? 'border-forest-700/40 bg-forest-50/40' : 'border-charcoal-200 bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-forest-700">
                          {item.category}
                        </span>
                        <h3 className="mt-0.5 text-base font-bold text-charcoal-950">{item.q}</h3>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 text-forest-800 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-charcoal-600">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="mt-12 rounded-2xl bg-forest-950 p-8 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-bold">Still have a question?</h3>
              <p className="mt-1 text-sm text-forest-100/80">
                Speak directly with our Hyderabad operations team or chat on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-forest-900 hover:bg-forest-50"
              >
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
