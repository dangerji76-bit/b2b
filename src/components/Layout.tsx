import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Network, Printer, Camera, Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { SITE, DISCLAIMER } from '@/data/site';

const NAV = [
  { to: '/guides', label: 'Field Guides' },
  { to: '/process', label: 'Process' },
  { to: '/about', label: 'The Business' },
  { to: '/policies', label: 'Policies' },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label={`${SITE.name} home`}>
      <span className="relative grid place-items-center w-9 h-9 rounded-md bg-slate-900 overflow-hidden">
        <svg viewBox="0 0 32 32" className="w-6 h-6" aria-hidden="true">
          <circle cx="16" cy="10" r="3" fill="#38BDF8" />
          <circle cx="9" cy="21" r="2.4" fill="#2DD4BF" />
          <circle cx="23" cy="21" r="2.4" fill="#2DD4BF" />
          <path d="M16 10L9 21M16 10l7 11M9 21h14" stroke="#94A3B8" strokeWidth="1.4" fill="none" />
        </svg>
      </span>
      <span className={`leading-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        <span className="block font-bold text-[15px] tracking-tight">Easy IT Setup</span>
        <span className={`block mono-label ${light ? 'text-slate-400' : 'text-slate-500'}`}>B2B Infrastructure</span>
      </span>
    </Link>
  );
}

export function SystemIcons() {
  return (
    <span className="flex items-center gap-1.5 text-slate-400" aria-hidden="true">
      <Network className="w-4 h-4" />
      <Printer className="w-4 h-4" />
      <Camera className="w-4 h-4" />
    </span>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-3 focus:left-3 focus:bg-slate-900 focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="section-pad flex items-center justify-between h-16">
          <Logo />
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {NAV.map((item) => {
              const active = location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                    active ? 'text-cobalt-600 bg-cobalt-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/enquiry"
              className="ml-3 inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-cobalt-700 transition-colors"
            >
              Start an Enquiry
              <ArrowRight className="w-4 h-4" />
            </Link>
          </nav>
          <button
            className="lg:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-slate-200 bg-white px-5 py-4 flex flex-col gap-1" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-3 py-2.5 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/enquiry"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Start an Enquiry
              <ArrowRight className="w-4 h-4" />
            </Link>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="section-pad py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-relaxed text-slate-400">{SITE.hq}</p>
          <p className="mono-label text-teal2-400">Independent B2B Provider</p>
        </div>
        <div>
          <p className="mono-label text-slate-500 mb-4">Company</p>
          <ul className="space-y-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/enquiry" className="hover:text-white transition-colors">
                Business Enquiry
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mono-label text-slate-500 mb-4">Service Scope</p>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>India: on-site engineering visits + remote configuration</li>
            <li>United States: remote delivery from India, with vetted third-party field partner coordination for physical work</li>
          </ul>
        </div>
        <div>
          <p className="mono-label text-slate-500 mb-4">Policy Library</p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/policies" className="hover:text-white transition-colors">
                All 15 Policies
              </Link>
            </li>
            <li>
              <Link to="/policies/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/policies/independent-provider-and-trademark-disclaimer" className="hover:text-white transition-colors">
                Independent Provider Disclaimer
              </Link>
            </li>
            <li>
              <Link to="/policies/payment-cancellation-refund-policy" className="hover:text-white transition-colors">
                Payment & Refund Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="section-pad py-8 space-y-4">
          <p className="text-xs leading-relaxed text-slate-500">{DISCLAIMER_TEXT}</p>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Easy IT Setup · easyitsetup.com · Business-to-business services only. We do not
            provide consumer technical support, virus removal or PC repair.
          </p>
        </div>
      </div>
    </footer>
  );
}

const DISCLAIMER_TEXT = DISCLAIMER;
