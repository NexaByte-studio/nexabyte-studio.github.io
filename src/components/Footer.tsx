import React from 'react';
import { ArrowUp, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, STUDIO_CONTACT } from '../data/siteData';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#25334D] bg-[#060A16]">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="NexByte Studio Home" className="inline-block">
              <Logo variant="full" theme="dark" />
            </a>
            <p className="mt-4 font-display text-sm font-semibold tracking-[0.12em] text-white">
              {STUDIO_CONTACT.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              Transforming ideas into modern digital experiences through creative website
              development, responsive design, and innovative technology.
            </p>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[#94A3B8] transition hover:text-[#36C9FF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
              Connect
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              <p className="break-all">
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="transition hover:text-[#36C9FF]"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </p>
              <p>{STUDIO_CONTACT.location}</p>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                aria-label="Email NexByte Studio"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#25334D] bg-[#10182B]/70 text-[#94A3B8] transition hover:border-[#36C9FF]/50 hover:text-[#36C9FF]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={STUDIO_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NexByte Studio on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#25334D] bg-[#10182B]/70 text-[#94A3B8] transition hover:border-[#36C9FF]/50 hover:text-[#36C9FF]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message NexByte Studio on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#25334D] bg-[#10182B]/70 text-[#94A3B8] transition hover:border-[#36C9FF]/50 hover:text-[#36C9FF]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#25334D]/70 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#94A3B8]">
            &copy; {currentYear} {STUDIO_CONTACT.brandName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-[#25334D] bg-[#10182B]/70 px-3.5 py-2 text-xs font-medium text-[#94A3B8] transition hover:border-[#36C9FF]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
