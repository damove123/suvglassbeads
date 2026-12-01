import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';
import { Logo } from './Logo';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/storia', label: 'Chi Siamo & Storia', end: false },
  { to: '/collezione', label: 'Collezione', end: false },
  { to: '/contatti', label: 'Contatti & Sedi', end: false },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-[0_6px_28px_rgba(31,29,29,0.06)] border-b border-[#B89758]/25'
          : 'bg-[#FAF8F5]/92 backdrop-blur-sm border-b border-[#B89758]/20'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8 lg:py-3">
        <Link
          to="/"
          aria-label="SUV Venetian Beads — Torna alla Home"
          className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E1E2A]"
        >
          <Logo variant="dark" compact />
        </Link>

        {/* Desktop Navigation (lg+ per evitare affollamento su iPad portrait) */}
        <nav aria-label="Navigazione principale" className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-[0.86rem] font-medium tracking-[0.06em] uppercase whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'text-[#6E1E2A]'
                    : 'text-[#5C5555] hover:text-[#1F1D1D]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#B89758] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            to="/contatti"
            className="inline-flex items-center gap-2 rounded-full border border-[#6E1E2A]/25 bg-[#6E1E2A] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF8F5] transition-all duration-200 hover:bg-[#4A121B] hover:shadow-md"
          >
            <MapPin className="h-3.5 w-3.5 text-[#D4BA82]" />
            Visita l&apos;Atelier
          </Link>
        </div>

        {/* Mobile & iPad Menu Button (target touch >= 44px) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#B89758]/40 bg-white/70 text-[#6E1E2A] transition-colors hover:bg-[#6E1E2A]/8 active:scale-95 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile & iPad Dropdown Navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[420px] border-t border-[#B89758]/20' : 'max-h-0'
        }`}
      >
        <nav
          aria-label="Navigazione mobile e tablet"
          className="mx-auto flex max-w-2xl flex-col gap-1.5 bg-[#FAF8F5] px-5 py-5 sm:px-8"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex min-h-[46px] items-center rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? 'bg-[#6E1E2A]/10 text-[#6E1E2A]'
                    : 'text-[#1F1D1D] hover:bg-[#F3EFE8]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mt-3 pt-3.5 border-t border-[#B89758]/25">
            <Link
              to="/contatti"
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#6E1E2A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] hover:bg-[#4A121B]"
            >
              <MapPin className="h-4 w-4 text-[#D4BA82]" />
              Salizada dei Greci &amp; Museo
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};
