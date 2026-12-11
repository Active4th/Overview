'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  Menu,
  Play,
  Search,
  Send,
  Users,
  X,
} from 'lucide-react';
import type { SiteConfig, SiteDocument, ProjectProfile } from '@/lib/content';
import type { UiLabels } from '@/lib/ui-strings';
import { MarkdownText } from './MarkdownText';
import EcosystemInfographic from './EcosystemInfographic';

interface Active4thPortalProps {
  config: SiteConfig;
  doc: SiteDocument;
  ui: UiLabels;
}

type FilterCategory = 'all' | ProjectProfile['category'];

function getContactIcon(text: string) {
  const lower = text.toLowerCase();
  if (lower.includes('mailto:') || lower.includes('@edu.kpi.ua')) {
    return <Mail className="w-4 h-4 text-[#1B4965] shrink-0" aria-hidden="true" />;
  }
  if (lower.includes('t.me') || lower.includes('telegram')) {
    return <Send className="w-4 h-4 text-[#1B4965] shrink-0" aria-hidden="true" />;
  }
  if (lower.includes('facebook')) {
    return <Users className="w-4 h-4 text-[#1B4965] shrink-0" aria-hidden="true" />;
  }
  return <ExternalLink className="w-4 h-4 text-[#1B4965] shrink-0" aria-hidden="true" />;
}

export default function Active4thPortal({
  config,
  doc,
  ui,
}: Active4thPortalProps) {
  const [filterCat, setFilterCat] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBlockIdx, setActiveBlockIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const htmlLang = doc.lang.htmlLang || (doc.lang.code === 'ua' ? 'uk' : doc.lang.code);
    document.documentElement.lang = htmlLang;
  }, [doc.lang]);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('active4th_scroll_y');
      if (saved !== null) {
        sessionStorage.removeItem('active4th_scroll_y');
        const targetY = Number(saved);
        if (!Number.isNaN(targetY) && targetY > 0) {
          window.scrollTo({ top: targetY, behavior: 'instant' });
        }
      }
    } catch {
      // ignore storage errors in restricted environments
    }
  }, [doc.lang.code]);

  const handleLanguageClick = () => {
    try {
      sessionStorage.setItem('active4th_scroll_y', String(window.scrollY));
    } catch {
      // ignore storage errors in restricted environments
    }
  };

  const secPhilosophy = doc.sections[0];
  const secComparison = doc.sections[1];
  const secProjects = doc.sections[2];
  const secCooperation = doc.sections[3];
  const secManifesto = doc.sections[4];
  const extraSections = doc.sections.slice(5);

  const projectsList = useMemo(
    () => secProjects?.projects || [],
    [secProjects]
  );

  const tableRowsWithProject = useMemo(() => {
    const rows = secComparison?.table?.rows || [];
    return rows.map((row, idx) => {
      const matchedProject = projectsList[idx] || null;
      return {
        row,
        project: matchedProject,
      };
    });
  }, [secComparison, projectsList]);

  const filteredTableRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tableRowsWithProject.filter(({ row, project }) => {
      const matchesCat =
        filterCat === 'all' || (project && project.category === filterCat);
      const matchesQuery =
        !q ||
        row.some((cell) => cell.toLowerCase().includes(q)) ||
        (project &&
          (project.title.toLowerCase().includes(q) ||
            project.paragraphs.some((p) => p.toLowerCase().includes(q))));
      return matchesCat && matchesQuery;
    });
  }, [tableRowsWithProject, filterCat, searchQuery]);

  const jumpToProject = (projectId: string) => {
    const el = document.getElementById(`proj-${projectId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const participationSubSection = secCooperation?.subSections?.[0];
  const contactsSubSection = secCooperation?.subSections?.[1];
  const infographicSrc = doc.lang.infographic || config.infographic;
  const rawPresentationSrc = doc.lang.presentationPdf || config.presentationPdf;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const presentationHref = rawPresentationSrc
    ? rawPresentationSrc.startsWith('http')
      ? rawPresentationSrc
      : `${basePath}${rawPresentationSrc.startsWith('/') ? '' : '/'}${rawPresentationSrc}`
    : null;

  const langHref = (code: string) =>
    code === config.defaultLang ? '/' : `/${code}/`;

  const editGithubHref = config.repositoryUrl
    ? `${config.repositoryUrl.replace(/\/$/, '')}/blob/main/public/${doc.lang.file.replace(/^\.\//, '')}`
    : null;

  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E5E0D8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4965] rounded-sm"
          >
            Active4th
          </a>

          {/* Zone 2: concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#57534E]"
          >
            {secManifesto && (
              <a
                href="#sec-manifesto"
                className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {ui.nav.manifesto}
              </a>
            )}
            {secPhilosophy && (
              <a
                href="#sec-philosophy"
                className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {ui.nav.philosophy}
              </a>
            )}
            {secComparison && (
              <a
                href="#sec-comparison"
                className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {ui.nav.comparison}
              </a>
            )}
            {secProjects && (
              <a
                href="#sec-projects"
                className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {ui.nav.projects}
              </a>
            )}
            {secCooperation && (
              <a
                href="#sec-partnership"
                className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {ui.nav.partnership}
              </a>
            )}
            {contactsSubSection && (
              <a
                href="#sec-contacts"
                className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {ui.nav.contacts}
              </a>
            )}
          </nav>

          {/* Zone 3: Language Switcher + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center gap-1 bg-[#F3EFE7] p-1 rounded-lg border border-[#E5E0D8]"
            >
              {config.languages.map((lang) => {
                const isActive = lang.code === doc.lang.code;
                return (
                  <Link
                    key={lang.code}
                    href={langHref(lang.code)}
                    scroll={false}
                    onClick={handleLanguageClick}
                    aria-current={isActive ? 'page' : undefined}
                    title={lang.name}
                    className={`px-2.5 py-1.5 min-h-[34px] inline-flex items-center justify-center rounded-md font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-[#57534E] hover:text-[#1C1917] hover:bg-white/70'
                    }`}
                  >
                    {lang.label}
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={ui.mobileMenuLabel}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E0D8] bg-white text-[#1C1917]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile section navigation"
            className="lg:hidden border-t border-[#E5E0D8] bg-white px-4 py-3 flex flex-col gap-1"
          >
            {[
              { href: '#sec-manifesto', label: ui.nav.manifesto, show: !!secManifesto },
              { href: '#sec-philosophy', label: ui.nav.philosophy, show: !!secPhilosophy },
              { href: '#sec-comparison', label: ui.nav.comparison, show: !!secComparison },
              { href: '#sec-projects', label: ui.nav.projects, show: !!secProjects },
              { href: '#sec-partnership', label: ui.nav.partnership, show: !!secCooperation },
              { href: '#sec-contacts', label: ui.nav.contacts, show: !!contactsSubSection },
            ]
              .filter((item) => item.show)
              .map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-md text-sm font-medium text-[#1C1917] hover:bg-[#F3EFE7]"
                >
                  {item.label}
                </a>
              ))}
          </nav>
        )}
      </header>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Hero / Masthead */}
        <section aria-labelledby="hero-heading">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#57534E] font-medium">
              <span>Active Force Ecosystem</span>
              <span aria-hidden="true">·</span>
              <span>Erasmus+</span>
              <span aria-hidden="true">·</span>
              <span>Horizon Europe</span>
              <span aria-hidden="true">·</span>
              <span>European Green Deal</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-5">
                <h1
                  id="hero-heading"
                  className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917] text-balance"
                >
                  {doc.brandTitle}
                </h1>
                {doc.heroSubtitle && (
                  <p className="text-lg sm:text-xl font-medium text-[#1B4965] leading-snug max-w-2xl">
                    {doc.heroSubtitle}
                  </p>
                )}

                {doc.mission && (
                  <div className="border-y border-[#E5E0D8] py-5 max-w-2xl text-base sm:text-[1.05rem] leading-relaxed text-[#292524]">
                    <MarkdownText text={doc.mission} />
                  </div>
                )}
              </div>

              {/* Clean Typographic Portal Directory Card (Click-only, no Copy buttons) */}
              <aside className="lg:col-span-4 bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3">
                  <span className="text-xs uppercase tracking-widest text-[#57534E] font-semibold">
                    {ui.nav.projects}
                  </span>
                  <Compass className="w-4 h-4 text-[#1B4965]" aria-hidden="true" />
                </div>
                <ul className="divide-y divide-[#E5E0D8]">
                  {projectsList.map((proj) => (
                    <li key={proj.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-3">
                        <a
                          href={`#proj-${proj.id}`}
                          className="font-serif font-semibold text-[#1C1917] hover:text-[#1B4965] transition-colors"
                        >
                          {proj.shortCode}
                        </a>
                        {proj.portalLink && (
                          <a
                            href={proj.portalLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#1B4965] hover:underline whitespace-nowrap shrink-0"
                          >
                            <span>{proj.portalLink.href.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                {presentationHref && (
                  <div className="border-t border-[#E5E0D8] pt-3.5">
                    <a
                      href={presentationHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 text-sm font-medium text-[#1B4965] hover:underline"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <FileText className="w-4 h-4 text-[#9A5B13] shrink-0" aria-hidden="true" />
                        <span className="truncate">{ui.hero.presentationCta}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </aside>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#sec-projects"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1C1917] text-[#FBF9F5] text-sm font-semibold hover:bg-[#1B4965] transition-colors whitespace-nowrap"
              >
                <span>{ui.hero.exploreCta}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              {doc.ecosystemPortal && (
                <a
                  href={doc.ecosystemPortal.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#D6CEBE] text-[#1C1917] text-sm font-semibold hover:bg-[#F3EFE7] transition-colors whitespace-nowrap"
                >
                  <span>{doc.ecosystemPortal.label || ui.hero.portalCta}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#1B4965]" aria-hidden="true" />
                </a>
              )}

              {config.heroVideoUrl && (
                <a
                  href={config.heroVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${ui.hero.videoCta} (EN · 20+)`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F3EFE7] border border-[#D6CEBE] text-[#1C1917] text-sm font-semibold hover:bg-[#EAE3D5] transition-colors whitespace-nowrap"
                >
                  <Play className="w-4 h-4 text-[#9A5B13]" aria-hidden="true" />
                  <span>{ui.hero.videoCta}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                </a>
              )}

              {config.totalScienceVideoUrl && (
                <a
                  href={config.totalScienceVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F3EFE7] border border-[#D6CEBE] text-[#1C1917] text-sm font-semibold hover:bg-[#EAE3D5] transition-colors whitespace-nowrap"
                >
                  <Play className="w-4 h-4 text-[#1B4965]" aria-hidden="true" />
                  <span>{ui.hero.totalScienceVideoCta}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* 10-Point Active4th Manifesto (directly after Hero CTA links) */}
        {secManifesto && (
          <section
            id="sec-manifesto"
            aria-labelledby="manifesto-heading"
            className="pt-8 border-t border-[#E5E0D8] space-y-6 scroll-mt-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-widest text-[#57534E] font-mono">
                  Active4th Manifesto · RBE · SDD · Open Science
                </div>
                <h2
                  id="manifesto-heading"
                  className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917] text-balance"
                >
                  {secManifesto.title}
                </h2>
              </div>

              {secManifesto.actionLink && (
                <a
                  href={secManifesto.actionLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1B4965] text-white text-sm font-semibold hover:bg-[#123347] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>{secManifesto.actionLink.label}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>

            {secManifesto.paragraphs.map((p, idx) => (
              <p key={idx} className="max-w-3xl text-base leading-relaxed text-[#292524]">
                <MarkdownText text={p} />
              </p>
            ))}

            {secManifesto.orderedItems.length > 0 && (
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {secManifesto.orderedItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="bg-white border border-[#E5E0D8] rounded-xl p-5 flex items-start gap-4"
                  >
                    <span className="font-mono text-sm font-semibold text-[#9A5B13] tabular-nums shrink-0 pt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="text-sm sm:text-[0.95rem] leading-relaxed text-[#292524]">
                      <MarkdownText text={item} />
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
        )}

        {/* Interactive Ecosystem Infographic (immediately after Manifesto) */}
        {infographicSrc && (
          <section
            id="sec-infographic"
            aria-label={ui.infographic.title}
            className="pt-8 border-t border-[#E5E0D8] scroll-mt-20"
          >
            <EcosystemInfographic
              imageSrc={infographicSrc}
              labels={ui.infographic}
              projects={projectsList}
              onSelectProject={jumpToProject}
            />
          </section>
        )}

        {/* Section 1: Philosophy, Pedagogy & Tech Engine */}
        {secPhilosophy && (
          <section
            id="sec-philosophy"
            aria-labelledby="sec1-heading"
            className="pt-8 border-t border-[#E5E0D8] space-y-6 scroll-mt-20"
          >
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-widest text-[#57534E] font-mono">
                {secPhilosophy.index} · RBE = RBT + RBL
              </div>
              <h2
                id="sec1-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917] text-balance"
              >
                {secPhilosophy.title}
              </h2>
            </div>

            {secPhilosophy.paragraphs[0] && (
              <p className="max-w-3xl text-base sm:text-[1.05rem] leading-relaxed text-[#292524]">
                <MarkdownText text={secPhilosophy.paragraphs[0]} />
              </p>
            )}

            {secPhilosophy.paragraphs[1] && (
              <p className="max-w-3xl text-base font-medium text-[#1B4965]">
                <MarkdownText text={secPhilosophy.paragraphs[1]} />
              </p>
            )}

            {/* 4 Pedagogical Pillars */}
            {secPhilosophy.bullets.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {secPhilosophy.bullets.map((bullet, idx) => (
                  <article
                    key={idx}
                    className="bg-white border border-[#E5E0D8] rounded-xl p-6 leading-relaxed text-[0.97rem] text-[#292524]"
                  >
                    <MarkdownText text={bullet} />
                  </article>
                ))}
              </div>
            )}

            {/* Tech Stack Band */}
            {secPhilosophy.paragraphs[2] && (
              <div className="bg-[#F3EFE7] border border-[#E5E0D8] rounded-xl p-6 text-[0.97rem] leading-relaxed text-[#292524]">
                <MarkdownText text={secPhilosophy.paragraphs[2]} />
              </div>
            )}
          </section>
        )}

        {/* Section 2: Comparative Overview & Interactive Synergy Diagram */}
        {secComparison && (
          <section
            id="sec-comparison"
            aria-labelledby="sec2-heading"
            className="pt-8 border-t border-[#E5E0D8] space-y-6 scroll-mt-20"
          >
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-widest text-[#57534E] font-mono">
                {secComparison.index} · Active4th Matrix
              </div>
              <h2
                id="sec2-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917] text-balance"
              >
                {secComparison.title}
              </h2>
              {secComparison.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="max-w-3xl text-base leading-relaxed text-[#57534E]"
                >
                  <MarkdownText text={p} />
                </p>
              ))}
            </div>

            {/* Interactive Filter & Search Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Project domain filter"
                className="flex flex-wrap items-center gap-1.5 bg-[#F3EFE7] p-1 rounded-lg border border-[#E5E0D8]"
              >
                {(
                  [
                    { key: 'all', label: ui.comparison.filterAll },
                    { key: 'chem', label: ui.comparison.filterChem },
                    { key: 'digital', label: ui.comparison.filterDigital },
                    { key: 'eco', label: ui.comparison.filterEco },
                    { key: 'universal', label: ui.comparison.filterUniversal },
                  ] as Array<{ key: FilterCategory; label: string }>
                ).map((item) => {
                  const active = filterCat === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setFilterCat(item.key)}
                      aria-pressed={active}
                      className={`px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search
                  className="w-4 h-4 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.comparison.searchPlaceholder}
                  aria-label={ui.comparison.searchPlaceholder}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E5E0D8] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1B4965]"
                />
              </div>
            </div>

            {/* Desktop Table (md+) */}
            {secComparison.table && (
              <>
                <div className="hidden md:block bg-white border border-[#E5E0D8] rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F3EFE7] border-b border-[#E5E0D8]">
                          {secComparison.table.headers.map((header, idx) => (
                            <th
                              key={idx}
                              className="py-3.5 px-4 text-xs font-mono uppercase tracking-wider text-[#57534E] font-semibold"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E0D8]">
                        {filteredTableRows.length === 0 ? (
                          <tr>
                            <td
                              colSpan={secComparison.table.headers.length}
                              className="py-8 px-4 text-center text-sm text-[#57534E]"
                            >
                              {ui.comparison.noResults}
                            </td>
                          </tr>
                        ) : (
                          filteredTableRows.map(({ row, project }, rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-[#FBF9F5] transition-colors align-top"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`py-4 px-4 text-sm leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-medium text-[#1C1917] min-w-[160px]'
                                      : 'text-[#292524]'
                                  } ${cIdx === 2 ? 'tabular-nums' : ''}`}
                                >
                                  <MarkdownText text={cell} />
                                  {cIdx === 0 && project && (
                                    <div className="mt-2">
                                      <a
                                        href={`#proj-${project.id}`}
                                        className="text-xs font-medium text-[#1B4965] hover:underline whitespace-nowrap"
                                      >
                                        {ui.comparison.viewProfile} →
                                      </a>
                                    </div>
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Mobile Stacked Comparison Cards (< md) */}
                <div className="md:hidden space-y-4">
                  {filteredTableRows.length === 0 ? (
                    <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 text-center text-sm text-[#57534E]">
                      {ui.comparison.noResults}
                    </div>
                  ) : (
                    filteredTableRows.map(({ row, project }, rIdx) => (
                      <article
                        key={rIdx}
                        className="bg-white border border-[#E5E0D8] rounded-xl p-5 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3 border-b border-[#E5E0D8] pb-3">
                          <div className="font-serif text-lg font-semibold text-[#1C1917]">
                            <MarkdownText text={row[0] || ''} />
                          </div>
                          {project && (
                            <a
                              href={`#proj-${project.id}`}
                              className="text-xs font-semibold text-[#1B4965] whitespace-nowrap shrink-0"
                            >
                              {ui.comparison.viewProfile} →
                            </a>
                          )}
                        </div>
                        <dl className="space-y-2.5 text-sm">
                          {row.slice(1).map((cell, idx) => (
                            <div key={idx}>
                              <dt className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
                                {secComparison.table?.headers[idx + 1]}
                              </dt>
                              <dd className="text-[#292524] mt-0.5 leading-relaxed">
                                <MarkdownText text={cell} />
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </article>
                    ))
                  )}
                </div>
              </>
            )}
          </section>
        )}

        {/* Section 3: Detailed Profiles of the Four Projects */}
        {secProjects && (
          <section
            id="sec-projects"
            aria-labelledby="sec3-heading"
            className="pt-8 border-t border-[#E5E0D8] space-y-6 scroll-mt-20"
          >
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-widest text-[#57534E] font-mono">
                {secProjects.index} · WTiM · Virtual Productions (VP) · EcoSolver · SuperMAN
              </div>
              <h2
                id="sec3-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917] text-balance"
              >
                {secProjects.title}
              </h2>
              {secProjects.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="max-w-3xl text-base leading-relaxed text-[#57534E]"
                >
                  <MarkdownText text={p} />
                </p>
              ))}
            </div>

            <div className="space-y-6">
              {projectsList.map((proj, pIdx) => (
                <article
                  key={proj.id}
                  id={`proj-${proj.id}`}
                  className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 space-y-6 scroll-mt-20"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E5E0D8] pb-5">
                    <div className="space-y-1">
                      <div className="text-xs font-mono text-[#57534E]">
                        {String(pIdx + 1).padStart(2, '0')} · {proj.shortCode}
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                        {proj.title}
                      </h3>
                    </div>

                    {proj.portalLink && (
                      <a
                        href={proj.portalLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B4965] text-white text-sm font-semibold hover:bg-[#123347] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                      >
                        <span>{ui.projects.openPortal}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <div className="space-y-4 max-w-3xl text-[1rem] leading-relaxed text-[#292524]">
                    {proj.paragraphs.map((para, idx) => (
                      <p key={idx}>
                        <MarkdownText text={para} />
                      </p>
                    ))}
                  </div>

                  {/* Interactive 5-Block Explorer (for Virtual Productions or any project with ordered list) */}
                  {proj.orderedItems.length > 0 && (
                    <div className="bg-[#FBF9F5] border border-[#E5E0D8] rounded-xl p-5 sm:p-6 space-y-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
                        <Layers className="w-4 h-4 text-[#1B4965]" aria-hidden="true" />
                        <span>{ui.projects.architectureTitle}</span>
                      </div>

                      <div
                        role="tablist"
                        aria-label={ui.projects.architectureTitle}
                        className="flex flex-wrap gap-1.5"
                      >
                        {proj.orderedItems.map((item, bIdx) => {
                          const headingPart = item.split(':')[0].replace(/\*\*/g, '').trim();
                          const active = bIdx === activeBlockIdx;
                          return (
                            <button
                              key={bIdx}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => setActiveBlockIdx(bIdx)}
                              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                active
                                  ? 'bg-[#1B4965] text-white'
                                  : 'bg-white border border-[#E5E0D8] text-[#57534E] hover:text-[#1C1917]'
                              }`}
                            >
                              {String(bIdx + 1).padStart(2, '0')} · {headingPart}
                            </button>
                          );
                        })}
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeBlockIdx}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="bg-white border border-[#E5E0D8] rounded-lg p-4 text-sm leading-relaxed text-[#292524]"
                        >
                          <MarkdownText
                            text={
                              proj.orderedItems[activeBlockIdx] ||
                              proj.orderedItems[0]
                            }
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  )}

                  {proj.bulletItems.length > 0 && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      {proj.bulletItems.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="bg-[#FBF9F5] border border-[#E5E0D8] rounded-lg p-4 text-sm text-[#292524]"
                        >
                          <MarkdownText text={b} />
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Section 4: Partnership Roadmap & Participation Formats */}
        {secCooperation && (
          <section
            id="sec-partnership"
            aria-labelledby="sec4-heading"
            className="pt-8 border-t border-[#E5E0D8] space-y-7 scroll-mt-20"
          >
            <div className="space-y-3">
              <div className="text-xs uppercase tracking-widest text-[#57534E] font-mono">
                {secCooperation.index} · Erasmus+ · Horizon Europe · Green Deal
              </div>
              <h2
                id="sec4-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917] text-balance"
              >
                {secCooperation.title}
              </h2>
              {secCooperation.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="max-w-3xl text-base leading-relaxed text-[#292524]"
                >
                  <MarkdownText text={p} />
                </p>
              ))}
            </div>

            {/* 3-Stage Roadmap */}
            {secCooperation.orderedItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {secCooperation.orderedItems.map((stage, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-2.5"
                  >
                    <div className="text-xs font-mono uppercase tracking-wider text-[#9A5B13] font-semibold">
                      {ui.partnership.stagePrefix} 0{idx + 1}
                    </div>
                    <div className="text-sm leading-relaxed text-[#292524]">
                      <MarkdownText text={stage} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Participation Formats */}
            {participationSubSection && (
              <div className="space-y-5">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                  {participationSubSection.title}
                </h3>
                {participationSubSection.paragraphs.map((p, idx) => (
                  <p key={idx} className="max-w-3xl text-sm sm:text-base text-[#57534E]">
                    <MarkdownText text={p} />
                  </p>
                ))}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {participationSubSection.bullets.map((bullet, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col gap-3"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#1B4965] shrink-0"
                        aria-hidden="true"
                      />
                      <div className="text-sm leading-relaxed text-[#292524]">
                        <MarkdownText text={bullet} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Direct Contacts Section */}
        {contactsSubSection && (
          <section
            id="sec-contacts"
            aria-labelledby="contacts-heading"
            className="pt-8 border-t border-[#E5E0D8] scroll-mt-20"
          >
            <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <h2
                  id="contacts-heading"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] tracking-tight"
                >
                  {contactsSubSection.title}
                </h2>
                {contactsSubSection.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base leading-relaxed text-[#57534E]">
                    <MarkdownText text={p} />
                  </p>
                ))}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="mailto:kontsevoi.serhii@edu.kpi.ua?subject=Active4th%20Partnership%20Inquiry"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1C1917] text-[#FBF9F5] text-sm font-semibold hover:bg-[#1B4965] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{ui.partnership.emailAction}</span>
                  </a>
                  {presentationHref && (
                    <a
                      href={presentationHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-[#F3EFE7] border border-[#D6CEBE] text-[#1C1917] text-sm font-semibold hover:bg-[#EAE3D5] transition-colors whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4 text-[#9A5B13]" aria-hidden="true" />
                      <span>{ui.hero.presentationCta}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <ul className="divide-y divide-[#E5E0D8] border border-[#E5E0D8] rounded-xl bg-[#FBF9F5] px-4 sm:px-5">
                  {contactsSubSection.bullets.map((item, idx) => (
                    <li key={idx} className="py-3.5 flex items-center gap-3 text-sm text-[#292524]">
                      {getContactIcon(item)}
                      <div className="leading-relaxed">
                        <MarkdownText text={item} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Any Additional Custom Sections Added to Markdown */}
        {extraSections.map((sec) => (
          <section
            key={sec.index}
            className="pt-8 border-t border-[#E5E0D8] space-y-4"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              {sec.index}. {sec.title}
            </h2>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="max-w-3xl text-base leading-relaxed text-[#292524]">
                <MarkdownText text={p} />
              </p>
            ))}
            {sec.orderedItems.length > 0 && (
              <ol className="list-decimal pl-5 space-y-2 text-sm text-[#292524]">
                {sec.orderedItems.map((item, idx) => (
                  <li key={idx}>
                    <MarkdownText text={item} />
                  </li>
                ))}
              </ol>
            )}
            {sec.bullets.length > 0 && (
              <ul className="list-disc pl-5 space-y-2 text-sm text-[#292524]">
                {sec.bullets.map((b, idx) => (
                  <li key={idx}>
                    <MarkdownText text={b} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Quiet Editorial Footer & Legal Disclaimer */}
        <footer className="pt-8 border-t border-[#E5E0D8] space-y-6 text-sm text-[#57534E]">
          {doc.disclaimer && (
            <div className="max-w-4xl leading-relaxed">
              <MarkdownText text={doc.disclaimer} />
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#E5E0D8]/70 text-xs">
            <span>
              Active4th · Active Force Ecosystem ({doc.lang.name})
            </span>

            {editGithubHref && (
              <a
                href={editGithubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#1B4965] font-medium hover:underline"
              >
                <span>{ui.partnership.editOnGithub}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
}
