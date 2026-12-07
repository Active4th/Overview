'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Maximize2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { ProjectProfile } from '@/lib/content';
import type { UiLabels } from '@/lib/ui-strings';

interface EcosystemInfographicProps {
  imageSrc: string;
  labels: UiLabels['infographic'];
  projects: ProjectProfile[];
  onSelectProject: (projectId: string) => void;
}

export default function EcosystemInfographic({
  imageSrc,
  labels,
  projects,
  onSelectProject,
}: EcosystemInfographicProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const resolvedSrc = imageSrc.startsWith('http')
    ? imageSrc
    : `${basePath}${imageSrc.startsWith('/') ? '' : '/'}${imageSrc}`;

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <>
      <figure className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] tracking-tight">
              {labels.title}
            </h3>
            <p className="text-xs text-[#57534E] mt-0.5">{labels.subtitle}</p>
          </div>

          {!imgError && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3EFE7] border border-[#E5E0D8] text-xs font-semibold text-[#1C1917] hover:bg-[#EAE3D5] transition-colors self-start sm:self-center cursor-pointer whitespace-nowrap shrink-0"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#1B4965]" aria-hidden="true" />
              <span>{labels.zoomLabel}</span>
            </button>
          )}
        </div>

        {/* Aspect-locked Infographic Frame */}
        {imgError ? (
          <div className="aspect-video w-full rounded-lg bg-[#F3EFE7] border border-[#E5E0D8] flex flex-col items-center justify-center p-6 text-center gap-2">
            <span className="font-serif text-lg font-semibold text-[#1C1917]">
              {labels.title}
            </span>
            <p className="text-sm text-[#57534E] max-w-lg">{labels.caption}</p>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={labels.zoomLabel}
            className="group relative block w-full aspect-video overflow-hidden rounded-lg border border-[#E5E0D8] bg-[#FBF9F5] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4965]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolvedSrc}
              alt={labels.caption}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
            />
          </button>
        )}

        {/* Quick Jump Links to the 4 Projects */}
        {projects.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-medium text-[#57534E] mr-1">
              {labels.jumpLabel}
            </span>
            {projects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectProject(proj.id)}
                className="px-3 py-1.5 rounded-md bg-[#FBF9F5] border border-[#E5E0D8] text-xs font-semibold text-[#1B4965] hover:bg-[#F3EFE7] hover:border-[#1B4965]/40 transition-colors cursor-pointer whitespace-nowrap"
              >
                {proj.shortCode} ↓
              </button>
            ))}
          </div>
        )}

        {/* Localized Caption + Expandable Text Guide */}
        <figcaption className="border-t border-[#E5E0D8] pt-4 space-y-3">
          <p className="text-sm text-[#57534E] leading-relaxed">
            {labels.caption}
          </p>

          <div>
            <button
              type="button"
              onClick={() => setGuideOpen((v) => !v)}
              aria-expanded={guideOpen}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4965] hover:underline cursor-pointer"
            >
              <span>{labels.guideToggle}</span>
              {guideOpen ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {guideOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3"
                >
                  {labels.guideItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FBF9F5] border border-[#E5E0D8] rounded-lg p-4 space-y-1"
                    >
                      <div className="text-xs font-mono font-semibold text-[#9A5B13]">
                        {item.label}
                      </div>
                      <p className="text-xs sm:text-sm text-[#292524] leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </figcaption>
      </figure>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && !imgError && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={labels.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#1C1917]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full bg-white rounded-xl overflow-hidden border border-[#E5E0D8] shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E0D8] bg-[#FBF9F5]">
                <span className="font-serif text-sm sm:text-base font-semibold text-[#1C1917] truncate pr-4">
                  {labels.title}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label={labels.closeLabel}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D8] text-xs font-semibold text-[#1C1917] hover:bg-[#F3EFE7] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>{labels.closeLabel}</span>
                </button>
              </div>
              <div className="p-2 sm:p-4 bg-white max-h-[82vh] overflow-auto flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolvedSrc}
                  alt={labels.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[76vh] object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
