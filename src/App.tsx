import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Gauge,
  LayoutTemplate,
  MessageSquareText,
  MonitorSmartphone,
  Palette,
  RefreshCw,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import {
  BENEFITS,
  NAV_ITEMS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  VALUES,
  type BenefitItem,
  type ProjectItem,
  type ServiceItem,
  type ValueItem,
} from './data/siteData';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/Navbar';
import { HeroVisual } from './components/HeroVisual';
import { Reveal } from './components/Reveal';
import { SpotlightCard } from './components/SpotlightCard';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const renderValueIcon = (icon: ValueItem['icon']) => {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className="h-5 w-5" />;
    case 'target':
      return <Target className="h-5 w-5" />;
    case 'trending':
      return <TrendingUp className="h-5 w-5" />;
  }
};

const renderServiceIcon = (icon: ServiceItem['icon']) => {
  switch (icon) {
    case 'code':
      return <Code2 className="h-5 w-5" />;
    case 'layout':
      return <LayoutTemplate className="h-5 w-5" />;
    case 'refresh':
      return <RefreshCw className="h-5 w-5" />;
    case 'smartphone':
      return <Smartphone className="h-5 w-5" />;
    case 'cpu':
      return <Cpu className="h-5 w-5" />;
    case 'workflow':
      return <Workflow className="h-5 w-5" />;
  }
};

const renderBenefitIcon = (icon: BenefitItem['icon']) => {
  switch (icon) {
    case 'palette':
      return <Palette className="h-5 w-5" />;
    case 'monitor':
      return <MonitorSmartphone className="h-5 w-5" />;
    case 'gauge':
      return <Gauge className="h-5 w-5" />;
    case 'message':
      return <MessageSquareText className="h-5 w-5" />;
  }
};

const App: React.FC = () => {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedProjectType, setSelectedProjectType] = useState<string>('');

  const handleRequestSimilar = (projectType: string) => {
    setSelectedProjectType(projectType);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      contactEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080D1B] text-white">
      {/* Subtle fixed ambient aurora orbs so frosted glass cards refract rich depth */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="aurora-a absolute -left-32 top-[12%] h-[520px] w-[520px] rounded-full bg-[#2563EB]/14 blur-[140px]" />
        <div className="aurora-b absolute -right-32 top-[44%] h-[480px] w-[480px] rounded-full bg-[#36C9FF]/10 blur-[140px]" />
        <div className="aurora-a absolute bottom-[6%] left-[28%] h-[420px] w-[420px] rounded-full bg-[#2563EB]/11 blur-[140px]" />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="relative z-10">
        {/* SECTION 2: HERO */}
        <section
          id="home"
          className="relative flex min-h-[100svh] items-center overflow-hidden pt-[74px]"
        >
          {/* Animated subtle background grid */}
          <div
            aria-hidden="true"
            className="digital-grid grid-drift pointer-events-none absolute inset-0 opacity-[0.38] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_45%,transparent_100%)]"
          />

          {/* Soft atmospheric radial glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-[#2563EB]/16 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-1/6 h-[380px] w-[380px] rounded-full bg-[#36C9FF]/10 blur-[110px]"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
            {/* Hero Copy */}
            <div className="min-w-0 lg:col-span-7">
              <div className="glass-pill hero-enter hero-enter-1 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#36C9FF] opacity-70 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#36C9FF] shadow-[0_0_8px_rgba(54,201,255,0.9)]" />
                </span>
                <span className="text-xs font-medium tracking-wide text-slate-200">
                  Available for New Projects
                </span>
              </div>

              <h1 className="hero-enter hero-enter-2 mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px]">
                BUILD BEYOND
                <br />
                <span className="text-gradient-animated">
                  THE ORDINARY.
                </span>
              </h1>

              <p className="hero-enter hero-enter-3 mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                We transform ideas into powerful digital experiences through modern website
                development, creative design and innovative technology.
              </p>

              <div className="hero-enter hero-enter-4 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  className="btn-sheen inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_38px_-12px_rgba(37,99,235,0.9),inset_0_1px_0_rgba(255,255,255,0.24)] transition duration-200 hover:bg-[#1D4ED8] hover:shadow-[0_16px_44px_-10px_rgba(54,201,255,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#projects"
                  className="glass-pill inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-100 transition duration-200 hover:border-[#36C9FF]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
                >
                  <span>Explore Our Work</span>
                  <ArrowUpRight className="h-4 w-4 text-[#36C9FF]" />
                </a>
              </div>

              {/* Subtle discipline indicators (factual, no invented metrics) */}
              <div className="hero-enter hero-enter-5 mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium tracking-wide text-[#94A3B8]">
                <span className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#36C9FF]" />
                  Website Development
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#36C9FF]" />
                  Digital Experiences
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#36C9FF]" />
                  AI &amp; Automation
                </span>
              </div>
            </div>

            {/* Abstract 3D-inspired Digital Visual */}
            <div className="min-w-0 lg:col-span-5">
              <HeroVisual />
            </div>
          </div>
        </section>

        {/* SECTION 3: ABOUT */}
        <section
          id="about"
          className="relative border-t border-[#25334D]/60 bg-[#0A1020]/60 py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <Reveal className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#36C9FF]">
                  About NexByte Studio
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                  MORE THAN JUST WEBSITES.
                </h2>
              </Reveal>

              <Reveal className="lg:col-span-7" delay={80}>
                <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                  NexByte Studio is a digital development studio focused on helping businesses
                  establish a strong online presence through modern, responsive and user-focused
                  digital solutions.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  We believe every great digital experience begins with a simple idea and the
                  right technology.
                </p>
              </Reveal>
            </div>

            {/* Three Value Cards */}
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {VALUES.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 80}>
                  <SpotlightCard className="group flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B]/70 text-[#36C9FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition duration-300 group-hover:scale-105 group-hover:border-[#36C9FF]/45 group-hover:shadow-[0_0_24px_-6px_rgba(54,201,255,0.65)]">
                      {renderValueIcon(item.icon)}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: SERVICES */}
        <section id="services" className="relative border-t border-[#25334D]/60 py-20 sm:py-24 lg:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/4 h-[340px] w-[340px] rounded-full bg-[#2563EB]/10 blur-[120px]"
          />

          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#36C9FF]">
                    Services
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
                    WHAT WE BUILD.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    Core website design and development capabilities tailored to modern businesses,
                    with AI and automation engagements scoped on request.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service, idx) => (
                <Reveal key={service.id} delay={idx * 60}>
                  <SpotlightCard className="group flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B]/70 text-[#36C9FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition duration-300 group-hover:scale-105 group-hover:border-[#36C9FF]/50 group-hover:shadow-[0_0_26px_-6px_rgba(54,201,255,0.75)]">
                        {renderServiceIcon(service.icon)}
                      </span>
                      {service.badge && (
                        <span className="inline-flex shrink-0 items-center rounded-full border border-[#36C9FF]/35 bg-[#36C9FF]/12 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-[#36C9FF] backdrop-blur-md">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                      {service.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-[#36C9FF]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: FEATURED PROJECTS */}
        <section
          id="projects"
          className="relative border-t border-[#25334D]/60 bg-[#0A1020]/60 py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#36C9FF]">
                    Portfolio
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
                    SELECTED WORK.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    Explore three demonstration website concepts illustrating how NexByte Studio
                    approaches hospitality, fitness, and corporate business experiences.
                  </p>
                </div>

                <span className="inline-flex w-fit items-center rounded-full border border-[#25334D] bg-[#10182B]/80 px-3.5 py-1.5 text-xs font-medium text-[#94A3B8]">
                  All entries below are Demo Concepts
                </span>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project, idx) => (
                <Reveal
                  key={project.id}
                  delay={idx * 80}
                  className={idx === PROJECTS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}
                >
                  <SpotlightCard
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl ${
                      idx === PROJECTS.length - 1 ? 'md:grid md:grid-cols-2 lg:flex lg:flex-col' : ''
                    }`}
                  >
                    {/* Project Visual */}
                    <div
                      className={`relative aspect-video overflow-hidden border-b border-white/10 bg-[#080D1B] ${
                        idx === PROJECTS.length - 1
                          ? 'md:aspect-auto md:h-full md:border-b-0 md:border-r lg:aspect-video lg:h-auto lg:border-b lg:border-r-0'
                          : ''
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        decoding="async"
                        width={1344}
                        height={756}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <span className="glass-pill absolute left-3.5 top-3.5 rounded-full border-[#36C9FF]/35 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-[#36C9FF]">
                        {project.demoLabel}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                        {project.category}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                        {project.description}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-[#080D1B]/70 px-2.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="btn-sheen inline-flex w-full items-center justify-between rounded-xl border border-white/12 bg-[#080D1B]/70 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:border-[#36C9FF]/50 hover:bg-[#10182B]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
                        >
                          <span>View Project</span>
                          <ArrowUpRight className="h-4 w-4 text-[#36C9FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: OUR PROCESS */}
        <section id="process" className="relative border-t border-[#25334D]/60 py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#36C9FF]">
                  Our Process
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
                  FROM IDEA TO EXECUTION.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  A structured, transparent four-step workflow designed to take projects cleanly
                  from initial conversation to launch.
                </p>
              </div>
            </Reveal>

            <div className="relative mt-14">
              {/* Desktop horizontal connector line with animated traveling cyan beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-[46px] hidden h-px overflow-hidden bg-[linear-gradient(90deg,transparent_0%,#25334D_12%,#2563EB_50%,#25334D_88%,transparent_100%)] lg:block"
              >
                <div className="process-beam h-full w-1/4 bg-[linear-gradient(90deg,transparent,#36C9FF,#FFFFFF,#36C9FF,transparent)] shadow-[0_0_12px_rgba(54,201,255,0.9)]" />
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {PROCESS_STEPS.map((step, idx) => (
                  <Reveal key={step.number} delay={idx * 80}>
                    <SpotlightCard as="div" className="group flex h-full flex-col rounded-2xl p-6">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#36C9FF]/35 bg-[#080D1B]/80 font-display text-sm font-bold text-[#36C9FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition duration-300 group-hover:border-[#36C9FF]/70 group-hover:shadow-[0_0_22px_-6px_rgba(54,201,255,0.75)]">
                          {step.number}
                        </span>
                        <span className="h-px flex-1 bg-white/10 lg:hidden" />
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold tracking-wider text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                        {step.description}
                      </p>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: WHY CHOOSE US */}
        <section
          aria-labelledby="why-heading"
          className="relative border-t border-[#25334D]/60 bg-[#0A1020]/60 py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#36C9FF]">
                  Studio Approach
                </p>
                <h2
                  id="why-heading"
                  className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]"
                >
                  WHY NEXBYTE STUDIO?
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((benefit, idx) => (
                <Reveal key={benefit.title} delay={idx * 70}>
                  <SpotlightCard className="group flex h-full flex-col rounded-2xl p-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B]/70 text-[#36C9FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition duration-300 group-hover:scale-105 group-hover:border-[#36C9FF]/45 group-hover:shadow-[0_0_24px_-6px_rgba(54,201,255,0.65)]">
                      {renderBenefitIcon(benefit.icon)}
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {benefit.description}
                    </p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: FINAL CALL TO ACTION */}
        <section className="relative border-t border-[#25334D]/60 py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="glass-card relative overflow-hidden rounded-3xl border-white/15 px-6 py-16 text-center shadow-[0_32px_90px_-28px_rgba(37,99,235,0.5),inset_0_1px_0_rgba(255,255,255,0.14)] sm:px-12 sm:py-20">
                <div
                  aria-hidden="true"
                  className="aurora-a pointer-events-none absolute -top-24 left-1/2 h-[300px] w-[540px] -translate-x-1/2 rounded-full bg-[#2563EB]/28 blur-[100px]"
                />
                <div
                  aria-hidden="true"
                  className="digital-grid grid-drift pointer-events-none absolute inset-0 opacity-[0.28]"
                />

                <div className="relative z-10 mx-auto max-w-3xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#36C9FF]">
                    Start a Conversation
                  </p>
                  <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                    YOUR NEXT BIG IDEA STARTS HERE.
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    Let&apos;s turn your vision into a digital experience that makes an impact.
                  </p>
                  <div className="mt-9">
                    <a
                      href="#contact"
                      className="btn-sheen inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_40px_-10px_rgba(37,99,235,0.9),inset_0_1px_0_rgba(255,255,255,0.25)] transition duration-200 hover:bg-[#1D4ED8] hover:shadow-[0_18px_46px_-10px_rgba(54,201,255,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#36C9FF]"
                    >
                      <span>Let&apos;s Build Together</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 9: CONTACT */}
        <ContactSection selectedProjectType={selectedProjectType} />
      </main>

      {/* SECTION 10: FOOTER */}
      <Footer />

      {/* Interactive Demo Project Preview Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
};

export default App;
