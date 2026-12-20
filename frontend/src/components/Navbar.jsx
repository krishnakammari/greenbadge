import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  ShieldCheck,
  Lock,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY } from '../data/siteData';

const DROPDOWNS = [
  {
    key: 'company',
    label: 'Company',
    items: [
      { label: 'About Us', to: '/about', desc: 'Our story, mission & leadership' },
      { label: 'Why Choose Us', to: '/why-choose-us', desc: 'Training, PSARA & 2-hr SLA' },
      { label: 'Life at GreenBadge', to: '/life-at-greenbadge', desc: 'Culture, drills & welfare' },
      { label: 'Our Locations', to: '/locations', desc: 'Hyderabad zones & regional hubs' },
      { label: 'Gallery', to: '/gallery', desc: 'Guards, training & operations' },
    ],
  },
  {
    key: 'resources',
    label: 'Resources',
    items: [
      { label: 'Testimonials', to: '/testimonials', desc: 'Reviews from RWAs & corporates' },
      { label: 'Blog & News', to: '/blog', desc: 'Security guides & updates' },
      { label: 'FAQ', to: '/faq', desc: 'Pricing, compliance & hiring answers' },
      { label: 'Careers', to: '/careers', desc: 'Open security guard positions' },
      { label: 'Customer Support', to: '/support', desc: '24/7 help desk & WhatsApp' },
    ],
  },
];

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
      isActive ? 'text-forest-800 bg-forest-50' : 'text-charcoal-700 hover:text-forest-800 hover:bg-forest-50/70'
    }`;

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-forest-950 text-forest-100 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-brass-500 font-medium">
              <ShieldCheck className="h-3.5 w-3.5" />
              PSARA-Ready • Hyderabad, Telangana
            </span>
            <a
              href={COMPANY.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#5cd19e]" />
              24/7 Control Room: {COMPANY.phoneDisplay}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/register/guard" className="hidden md:inline-flex items-center gap-1 hover:text-white transition-colors">
              <UserPlus className="h-3.5 w-3.5" />
              Guard Jobs
            </Link>
            <Link to="/admin" className="inline-flex items-center gap-1 font-medium text-forest-100/90 hover:text-white transition-colors">
              <Lock className="h-3 w-3" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div
        className={`border-b transition-all duration-200 ${
          scrolled
            ? 'border-charcoal-200/90 bg-white/95 backdrop-blur-md shadow-sm'
            : 'border-charcoal-200/70 bg-white'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0" aria-label="GreenBadge Home">
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/services" className={linkClass}>
              Services
            </NavLink>

            {DROPDOWNS.map((group) => (
              <div
                key={group.key}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.key)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === group.key ? null : group.key)}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-charcoal-700 hover:bg-forest-50/70 hover:text-forest-800 transition-colors cursor-pointer"
                  aria-expanded={openDropdown === group.key}
                >
                  {group.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openDropdown === group.key ? 'rotate-180' : ''}`}
                  />
                </button>

                {openDropdown === group.key && (
                  <div className="absolute left-0 top-full w-72 pt-2">
                    <div className="rounded-xl border border-charcoal-200 bg-white p-2 shadow-xl shadow-charcoal-950/10">
                      {group.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block rounded-lg px-3.5 py-2.5 hover:bg-forest-50 transition-colors group"
                        >
                          <div className="text-sm font-semibold text-charcoal-900 group-hover:text-forest-800">
                            {item.label}
                          </div>
                          <div className="text-xs text-charcoal-500 mt-0.5">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              to="/register/guard"
              className="rounded-lg border border-forest-800/25 bg-forest-50 px-3.5 py-2 text-sm font-semibold text-forest-800 hover:bg-forest-100 transition-colors"
            >
              Join as Guard
            </Link>
            <Link
              to="/register/client"
              className="inline-flex items-center gap-1.5 rounded-lg bg-forest-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-forest-700 transition-colors"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden rounded-lg p-2 text-charcoal-800 hover:bg-charcoal-100 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-charcoal-200 bg-white max-h-[82vh] overflow-y-auto">
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/services' },
                { label: 'About Us', to: '/about' },
                { label: 'Why Choose Us', to: '/why-choose-us' },
                { label: 'Life at GreenBadge', to: '/life-at-greenbadge' },
                { label: 'Our Locations', to: '/locations' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Testimonials', to: '/testimonials' },
                { label: 'Careers', to: '/careers' },
                { label: 'Blog / News', to: '/blog' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Customer Support', to: '/support' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                    location.pathname === link.to
                      ? 'bg-forest-50 text-forest-800'
                      : 'text-charcoal-700 hover:bg-charcoal-100'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-4 mt-2 border-t border-charcoal-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  to="/register/guard"
                  className="rounded-lg border border-forest-800/30 bg-forest-50 px-4 py-2.5 text-center text-sm font-semibold text-forest-800"
                >
                  Security Guard Registration
                </Link>
                <Link
                  to="/register/client"
                  className="rounded-lg bg-forest-800 px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Request Security Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
