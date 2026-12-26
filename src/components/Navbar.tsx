import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import { Logo } from './Logo';
import { ScrollProgress } from './ScrollProgress';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#080D1B]/72 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_14px_44px_rgba(0,0,0,0.48),inset_0_-1px_0_rgba(54,201,255,0.06)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
          aria-label="NexByte Studio Home"
        >
          <Logo variant="full" theme="dark" />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF] ${
                  isActive
                    ? 'text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-[linear-gradient(90deg,#2563EB,#36C9FF)] transition-all duration-200 ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="btn-sheen hidden items-center justify-center rounded-xl bg-[#2563EB] px-4.5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(37,99,235,0.85),inset_0_1px_0_rgba(255,255,255,0.25)] transition duration-200 hover:bg-[#1D4ED8] hover:shadow-[0_14px_34px_-8px_rgba(54,201,255,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF] lg:inline-flex"
          >
            <span>Let&apos;s Talk</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#25334D] bg-[#10182B]/80 text-white transition hover:border-[#36C9FF]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-nav-menu"
        aria-hidden={!mobileOpen}
        className={`overflow-hidden border-b border-[#25334D] bg-[#080D1B]/98 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'visible max-h-[calc(100vh-74px)] opacity-100'
            : 'invisible pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-6 pt-3 sm:px-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                tabIndex={mobileOpen ? undefined : -1}
                onClick={handleLinkClick}
                aria-current={isActive ? 'location' : undefined}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF] ${
                  isActive
                    ? 'border border-[#25334D] bg-[#10182B] text-white'
                    : 'text-[#94A3B8] hover:bg-[#10182B]/60 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#36C9FF]" />}
              </a>
            );
          })}

          <a
            href="#contact"
            tabIndex={mobileOpen ? undefined : -1}
            onClick={handleLinkClick}
            className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
          >
            Let&apos;s Talk
          </a>
        </nav>
      </div>
      <ScrollProgress />
    </header>
  );
};
