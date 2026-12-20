import { Link } from 'react-router-dom';
import { MessageCircle, Phone, FileText } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { buildWhatsAppLink } from '../lib/format';

export function FloatingWhatsApp() {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with GreenBadge on WhatsApp"
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-charcoal-950/25 hover:bg-[#15803D] hover:-translate-y-0.5 transition-all"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-charcoal-200 bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-3 divide-x divide-charcoal-200">
          <a
            href={COMPANY.phoneHref}
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold text-charcoal-800 hover:bg-forest-50"
          >
            <Phone className="h-4 w-4 text-forest-800" />
            Call 24/7
          </a>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold text-[#15803D] hover:bg-emerald-50"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <Link
            to="/register/client"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold text-white bg-forest-800"
          >
            <FileText className="h-4 w-4" />
            Get Quote
          </Link>
        </div>
      </div>
    </>
  );
}
