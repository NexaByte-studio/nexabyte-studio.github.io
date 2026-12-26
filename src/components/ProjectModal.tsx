import React, { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/siteData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (projectType: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onRequestSimilar,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move keyboard focus inside the modal on open
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        tabIndex={-1}
        aria-label="Close project preview"
        className="modal-backdrop-in fixed inset-0 bg-[#040812]/78 backdrop-blur-lg"
      />

      {/* Modal panel */}
      <div
        ref={panelRef}
        className="modal-panel-in glass-card relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border-white/15 bg-[#0D1528]/88 shadow-[0_36px_100px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#25334D] bg-[#10182B]/95 px-5 py-4 backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-full border border-[#36C9FF]/30 bg-[#36C9FF]/10 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[#36C9FF]">
              {project.demoLabel}
            </span>
            <span className="text-xs text-[#94A3B8]">{project.category}</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#25334D] text-[#94A3B8] transition hover:border-[#36C9FF]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="overflow-hidden rounded-xl border border-[#25334D] bg-[#080D1B]">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={1344}
              height={756}
              decoding="async"
              className="aspect-video w-full object-cover"
            />
          </div>

          <div className="mt-6">
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {project.fullSummary}
            </p>
          </div>

          {/* Transparent Demo Disclaimer */}
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#25334D] bg-[#080D1B]/70 p-4">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#36C9FF]" />
            <p className="text-xs leading-relaxed text-[#94A3B8] sm:text-[13px]">
              <strong className="font-semibold text-white">
                Demonstration Project Notice:
              </strong>{' '}
              This preview showcases a concept layout created by NexByte Studio to
              demonstrate design direction and structure. It is not a paid client
              engagement and no live client URL is claimed.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#36C9FF]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                Suggested Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#25334D] bg-[#080D1B] px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#25334D] pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#25334D] px-5 py-2.5 text-sm font-medium text-[#94A3B8] transition hover:border-slate-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
            >
              Close Preview
            </button>
            <button
              type="button"
              onClick={() => {
                const targetType = project.projectTypeValue;
                onClose();
                onRequestSimilar(targetType);
              }}
              className="btn-sheen inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(37,99,235,0.8),inset_0_1px_0_rgba(255,255,255,0.22)] transition hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
            >
              <span>Request a Similar Build</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
