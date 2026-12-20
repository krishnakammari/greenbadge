import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY, HYDERABAD_SERVICE_AREAS } from '../data/siteData';
import { buildWhatsAppLink } from '../lib/format';

export function Footer() {
  return (
    <footer className="bg-forest-950 text-forest-100/85 pb-20 lg:pb-0">
      {/* Top CTA Strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-500">
              Free Site Security Audit • Hyderabad
            </p>
            <h3 className="mt-1.5 text-2xl font-bold text-white">
              Need trained, verified guards deployed quickly?
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/register/client"
              className="inline-flex items-center gap-2 rounded-lg bg-brass-500 px-5 py-3 text-sm font-bold text-charcoal-950 hover:bg-[#d8b45c] transition-colors"
            >
              Request Quotation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#5cd19e]" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <BrandLogo variant="light" />
            <p className="mt-4 text-sm leading-relaxed text-forest-100/75">
              Hyderabad’s trusted private security partner delivering police-verified guards, disciplined supervision, and transparent statutory compliance for homes, offices, industries, and events.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-brass-500/35 bg-forest-900 px-3 py-2 text-xs text-brass-500">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>{COMPANY.licenseNote}</span>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Why Choose Us', to: '/why-choose-us' },
                { label: 'Life at GreenBadge', to: '/life-at-greenbadge' },
                { label: 'Our Locations', to: '/locations' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Testimonials', to: '/testimonials' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals & Resources */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Portals & Help</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Security Guard Registration', to: '/register/guard' },
                { label: 'Client Registration / Quote', to: '/register/client' },
                { label: 'Careers & Open Roles', to: '/careers' },
                { label: 'Blog & Security Guides', to: '/blog' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Customer Support', to: '/support' },
                { label: 'Admin Dashboard', to: '/admin' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Hyderabad HQ</h4>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#5cd19e] shrink-0 mt-1" />
                <span className="leading-relaxed">{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#5cd19e] shrink-0" />
                <a href={COMPANY.phoneHref} className="hover:text-white transition-colors">
                  {COMPANY.phoneDisplay} (24/7)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#5cd19e] shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Areas Strip */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest-100/60">
            Serving Across Hyderabad & Telangana:
          </p>
          <p className="mt-2 text-xs leading-relaxed text-forest-100/65">
            {HYDERABAD_SERVICE_AREAS.join(' • ')} • Warangal • Vijayawada • Visakhapatnam
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-forest-100/60 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {COMPANY.legalName} All rights reserved. (Demo placeholder content for preview.)
          </div>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
