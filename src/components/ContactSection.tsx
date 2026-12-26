import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  STUDIO_CONTACT,
} from '../data/siteData';
import { backendConfig, submitEnquiry } from '../lib/enquiryService';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface ContactSectionProps {
  selectedProjectType: string;
}

interface FormValues {
  name: string;
  email: string;
  businessName: string;
  projectType: string;
  budgetRange: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const FIELD_IDS: Record<keyof FormValues, string> = {
  name: 'contact-name',
  email: 'contact-email',
  businessName: 'contact-business',
  projectType: 'contact-type',
  budgetRange: 'contact-budget',
  description: 'contact-description',
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedProjectType,
}) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    businessName: '',
    projectType: PROJECT_TYPES[0],
    budgetRange: BUDGET_RANGES[1],
    description: '',
  });
  // Invisible anti-spam honeypot field
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<
    'idle' | 'sent' | 'prepared' | 'error'
  >('idle');
  const [submitSummary, setSubmitSummary] = useState<string>('');
  const [submitError, setSubmitError] = useState<string>('');
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => {
    if (selectedProjectType && PROJECT_TYPES.includes(selectedProjectType)) {
      setValues((prev) => ({ ...prev, projectType: selectedProjectType }));
    }
  }, [selectedProjectType]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailPattern.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.projectType) {
      next.projectType = 'Please select a project type.';
    }
    if (!data.budgetRange) {
      next.budgetRange = 'Please select an estimated budget range.';
    }
    if (!data.description.trim() || data.description.trim().length < 15) {
      next.description = 'Please share a brief project description (at least 15 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitMode !== 'idle') {
      setSubmitMode('idle');
      setSubmitError('');
      setPreparedBrief(null);
    }
  };

  const buildBriefText = (data: FormValues) => {
    const lines = [
      'Project Enquiry — NexByte Studio',
      '--------------------------------',
      `Name: ${data.name.trim()}`,
      `Email: ${data.email.trim()}`,
      `Business: ${data.businessName.trim() || 'Not specified'}`,
      `Project Type: ${data.projectType}`,
      `Budget Range: ${data.budgetRange}`,
      '',
      'Project Description:',
      data.description.trim(),
    ];
    return lines.join('\n');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silently ignore bot submissions caught by the honeypot field
    if (honeypot.trim().length > 0) {
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors) as (keyof FormValues)[];
    if (errorKeys.length > 0) {
      setSubmitMode('idle');
      setPreparedBrief(null);
      const firstInvalidEl = document.getElementById(FIELD_IDS[errorKeys[0]]);
      firstInvalidEl?.focus();
      return;
    }

    const briefText = buildBriefText(values);
    setPreparedBrief(briefText);
    setCopyStatus('idle');
    setSubmitError('');

    // Honest behavior: if backend keys are not configured yet, prepare manual handoff
    if (!backendConfig.isConfigured) {
      setSubmitMode('prepared');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEnquiry(values);
      if (result.ok) {
        const actions: string[] = [];
        if (result.storedInDatabase) actions.push('saved securely');
        if (result.emailSent) actions.push('sent to NexByte Studio');
        setSubmitSummary(
          `Your enquiry has been ${actions.join(' and ')}. We will reply to ${values.email.trim()} soon.`
        );
        setSubmitMode('sent');
      } else {
        setSubmitError(
          result.errorMessage ??
            'Could not send automatically. Please use email or WhatsApp below.'
        );
        setSubmitMode('error');
      }
    } catch {
      setSubmitError(
        'A network error occurred while sending your enquiry. Please use email or WhatsApp below.'
      );
      setSubmitMode('error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      businessName: '',
      projectType: PROJECT_TYPES[0],
      budgetRange: BUDGET_RANGES[1],
      description: '',
    });
    setHoneypot('');
    setErrors({});
    setSubmitMode('idle');
    setSubmitSummary('');
    setSubmitError('');
    setPreparedBrief(null);
    setCopyStatus('idle');
  };

  const handleCopy = async () => {
    if (!preparedBrief) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(preparedBrief);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = preparedBrief;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!ok) throw new Error('Copy failed');
      }
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('error');
    }
  };

  const emailSubject = encodeURIComponent(
    `New Project Enquiry: ${values.projectType} — ${values.name.trim() || 'Client'}`
  );
  const emailBody = encodeURIComponent(preparedBrief ?? '');
  const mailtoHref = `mailto:${STUDIO_CONTACT.email}?subject=${emailSubject}&body=${emailBody}`;
  const whatsappHref = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    preparedBrief ?? 'Hi NexByte Studio, I would like to discuss a website project.'
  )}`;

  const inputBaseClass =
    'w-full rounded-xl border bg-[#080D1B]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:outline-none focus:ring-2 focus:ring-[#36C9FF]/70 disabled:opacity-60';

  return (
    <section
      id="contact"
      className="relative border-t border-[#25334D]/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#36C9FF]">
              Contact
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
              LET&apos;S CREATE SOMETHING GREAT.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {backendConfig.isConfigured
                ? 'Share your idea, goals, and timeline below. Your enquiry goes directly to NexByte Studio.'
                : 'Share your idea, goals, and timeline below. Validate your brief in the form to send it directly via email or WhatsApp, or reach out using the channels alongside.'}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Direct Contact Channels */}
          <Reveal className="lg:col-span-5" delay={60}>
            <div className="space-y-4">
              <SpotlightCard
                as="a"
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="group flex items-start gap-4 rounded-2xl p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B]/70 text-[#36C9FF] transition duration-300 group-hover:scale-105 group-hover:border-[#36C9FF]/50 group-hover:shadow-[0_0_20px_-6px_rgba(54,201,255,0.7)]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
                    Email
                  </p>
                  <p className="mt-1 break-all font-display text-base font-semibold text-white">
                    {STUDIO_CONTACT.email}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Best for detailed project briefs and proposals.
                  </p>
                </div>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-[#36C9FF]" />
              </SpotlightCard>

              <SpotlightCard
                as="a"
                href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                  'Hi NexByte Studio, I would like to discuss a digital project.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B]/70 text-[#36C9FF] transition duration-300 group-hover:scale-105 group-hover:border-[#36C9FF]/50 group-hover:shadow-[0_0_20px_-6px_rgba(54,201,255,0.7)]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
                    WhatsApp Enquiry
                  </p>
                  <p className="mt-1 break-words font-display text-base font-semibold text-white">
                    {STUDIO_CONTACT.whatsappDisplay}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Quick questions and initial project discussions.
                  </p>
                </div>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-[#36C9FF]" />
              </SpotlightCard>

              <SpotlightCard
                as="a"
                href={STUDIO_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B]/70 text-[#36C9FF] transition duration-300 group-hover:scale-105 group-hover:border-[#36C9FF]/50 group-hover:shadow-[0_0_20px_-6px_rgba(54,201,255,0.7)]">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
                    LinkedIn
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-white">
                    NexByte Studio Profile
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Connect for updates and studio enquiries.
                  </p>
                </div>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-[#36C9FF]" />
              </SpotlightCard>

              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#36C9FF]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
                      Availability
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                      Currently open for new website development, landing page, and redesign
                      projects. AI and automation requests are scoped individually after a
                      discovery conversation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Validated Enquiry Form */}
          <Reveal className="lg:col-span-7" delay={120}>
            <div className="glass-card rounded-2xl p-5 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Invisible anti-spam honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200"
                    >
                      Name <span className="text-[#36C9FF]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      disabled={submitting}
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`${inputBaseClass} ${
                        errors.name ? 'border-rose-500/80' : 'border-[#25334D] hover:border-slate-500'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200"
                    >
                      Email <span className="text-[#36C9FF]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      disabled={submitting}
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-rose-500/80' : 'border-[#25334D] hover:border-slate-500'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-business"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200"
                  >
                    Business Name <span className="text-xs font-normal normal-case text-[#94A3B8]">(Optional)</span>
                  </label>
                  <input
                    id="contact-business"
                    type="text"
                    autoComplete="organization"
                    disabled={submitting}
                    value={values.businessName}
                    onChange={(e) => handleChange('businessName', e.target.value)}
                    placeholder="Your company or brand"
                    className={`${inputBaseClass} border-[#25334D] hover:border-slate-500`}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200"
                    >
                      Project Type <span className="text-[#36C9FF]">*</span>
                    </label>
                    <select
                      id="contact-type"
                      disabled={submitting}
                      value={values.projectType}
                      onChange={(e) => handleChange('projectType', e.target.value)}
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={errors.projectType ? 'contact-type-error' : undefined}
                      className={`${inputBaseClass} ${
                        errors.projectType ? 'border-rose-500/80' : 'border-[#25334D] hover:border-slate-500'
                      }`}
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#080D1B] text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p id="contact-type-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200"
                    >
                      Budget Range <span className="text-[#36C9FF]">*</span>
                    </label>
                    <select
                      id="contact-budget"
                      disabled={submitting}
                      value={values.budgetRange}
                      onChange={(e) => handleChange('budgetRange', e.target.value)}
                      aria-invalid={Boolean(errors.budgetRange)}
                      aria-describedby={errors.budgetRange ? 'contact-budget-error' : undefined}
                      className={`${inputBaseClass} ${
                        errors.budgetRange ? 'border-rose-500/80' : 'border-[#25334D] hover:border-slate-500'
                      }`}
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range} className="bg-[#080D1B] text-white">
                          {range}
                        </option>
                      ))}
                    </select>
                    {errors.budgetRange && (
                      <p id="contact-budget-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.budgetRange}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200"
                  >
                    Project Description <span className="text-[#36C9FF]">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    rows={4}
                    disabled={submitting}
                    value={values.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Tell us about what you want to build, key goals, or any target timeline..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'contact-description-error' : undefined}
                    className={`${inputBaseClass} resize-y ${
                      errors.description ? 'border-rose-500/80' : 'border-[#25334D] hover:border-slate-500'
                    }`}
                  />
                  {errors.description && (
                    <p id="contact-description-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* Honest status disclosure based on live backend configuration */}
                {backendConfig.isConfigured ? (
                  <div className="rounded-xl border border-[#36C9FF]/25 bg-[#080D1B]/75 px-4 py-3 text-xs leading-relaxed text-[#94A3B8]">
                    <strong className="font-medium text-slate-200">Secure submission:</strong>{' '}
                    Enquiries are sent via {backendConfig.summaryLabel} directly to NexByte Studio.
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#25334D]/90 bg-[#080D1B]/75 px-4 py-3 text-xs leading-relaxed text-[#94A3B8]">
                    <strong className="font-medium text-slate-200">Direct enquiry mode:</strong>{' '}
                    Backend keys are not connected yet, so submitting validates your brief locally
                    and prepares a ready-to-send email draft or WhatsApp message without storing data
                    on a server.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(37,99,235,0.85),inset_0_1px_0_rgba(255,255,255,0.22)] transition hover:bg-[#1D4ED8] hover:shadow-[0_16px_40px_-10px_rgba(54,201,255,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF] disabled:cursor-not-allowed disabled:opacity-75"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>{backendConfig.isConfigured ? 'Send Enquiry' : 'Prepare Enquiry'}</span>
                    </>
                  )}
                </button>
              </form>

              {/* Success State (live backend submission) */}
              {submitMode === 'sent' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="modal-panel-in mt-6 rounded-xl border border-emerald-400/35 bg-[#080D1B]/85 p-5 backdrop-blur-xl shadow-[0_14px_36px_-14px_rgba(16,185,129,0.25)]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-white">
                          Enquiry received — thank you!
                        </h3>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 rounded text-xs font-medium text-[#94A3B8] transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Send another
                        </button>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        {submitSummary}
                      </p>
                      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#36C9FF]/45 bg-[#36C9FF]/10 px-4 py-2.5 text-center text-xs font-semibold text-[#36C9FF] transition hover:bg-[#36C9FF]/20 sm:w-auto"
                        >
                          <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>Follow up on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Error State (preserves user's brief with fallback options) */}
              {submitMode === 'error' && (
                <div
                  role="alert"
                  className="modal-panel-in mt-6 rounded-xl border border-rose-500/45 bg-[#080D1B]/85 p-5 backdrop-blur-xl"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base font-semibold text-white">
                        Could not send automatically
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        {submitError} You can send your brief instantly using email, WhatsApp, or Copy Brief:
                      </p>
                      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                        <a
                          href={mailtoHref}
                          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-[#1D4ED8] sm:w-auto"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0" />
                          <span>Open Email Draft</span>
                        </a>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#36C9FF]/45 bg-[#36C9FF]/10 px-4 py-2.5 text-center text-xs font-semibold text-[#36C9FF] transition hover:bg-[#36C9FF]/20 sm:w-auto"
                        >
                          <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#25334D] bg-[#10182B] px-4 py-2.5 text-center text-xs font-semibold text-slate-200 transition hover:border-slate-500 sm:w-auto"
                        >
                          {copyStatus === 'copied' ? (
                            <>
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#36C9FF]" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 shrink-0" />
                              <span>Copy Brief</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Prepared Manual Handoff (when backend keys are not configured yet) */}
              {submitMode === 'prepared' && preparedBrief && (
                <div
                  role="status"
                  aria-live="polite"
                  className="modal-panel-in mt-6 rounded-xl border border-[#36C9FF]/40 bg-[#080D1B]/80 p-5 backdrop-blur-xl shadow-[0_14px_36px_-14px_rgba(54,201,255,0.25),inset_0_1px_0_rgba(255,255,255,0.08)]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#36C9FF]" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-white">
                          Your enquiry brief is ready to send
                        </h3>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 rounded text-xs font-medium text-[#94A3B8] transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Clear form
                        </button>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        Nothing has been submitted yet. Choose how you would like to send your validated brief:
                      </p>

                      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                        <a
                          href={mailtoHref}
                          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF] sm:w-auto"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0" />
                          <span>Open Email Draft</span>
                        </a>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#36C9FF]/45 bg-[#36C9FF]/10 px-4 py-2.5 text-center text-xs font-semibold text-[#36C9FF] transition hover:bg-[#36C9FF]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF] sm:w-auto"
                        >
                          <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#25334D] bg-[#10182B] px-4 py-2.5 text-center text-xs font-semibold text-slate-200 transition hover:border-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF] sm:w-auto"
                        >
                          {copyStatus === 'copied' ? (
                            <>
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#36C9FF]" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 shrink-0" />
                              <span>Copy Brief</span>
                            </>
                          )}
                        </button>
                      </div>

                      {copyStatus === 'error' && (
                        <p role="alert" className="mt-2.5 text-xs text-rose-400">
                          Could not copy automatically. Please use Open Email Draft or Send via WhatsApp.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
