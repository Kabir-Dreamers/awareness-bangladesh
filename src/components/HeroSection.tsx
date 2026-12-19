import { ArrowRight, Scale } from 'lucide-react';
import { motion } from 'motion/react';
import type { AppRoute } from '../types';
import type { Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  t: Translations;
  onNavigate: (route: AppRoute) => void;
  onScrollToProblems?: () => void;
}

export function HeroSection({ t, onNavigate, onScrollToProblems }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-200">
      {/* Subtle animated architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#2563EB]/[0.05] blur-3xl"
      />

      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#0D9488] mb-3">
              {t.hero.kicker}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#102A43] leading-[1.18] tracking-tight text-balance">
              {t.hero.heading}
            </h1>

            <p className="mt-5 text-base sm:text-[17px] text-[#102A43]/80 leading-relaxed max-w-xl">
              {t.hero.description}
            </p>

            <p className="mt-3 text-sm font-medium text-[#102A43]/65">
              “{t.brand.tagline}”
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  if (onScrollToProblems) {
                    onScrollToProblems();
                  } else {
                    onNavigate({ page: 'problems' });
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors shadow-sm min-h-[44px] whitespace-nowrap shrink-0"
              >
                <span>{t.hero.ctaProblems}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'laws' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#102A43] border border-slate-300 text-sm font-semibold hover:bg-[#F1F5F9] transition-colors min-h-[44px] whitespace-nowrap shrink-0"
              >
                <Scale className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                <span>{t.hero.ctaLaws}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Documentary Community Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <figure className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#F1F5F9] shadow-sm h-full flex flex-col">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-[400px]">
                <ResilientImage
                  src="/src/assets/images/hero_community_bangladesh_1794630698646.jpg"
                  alt={t.hero.imageAlt}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#102A43]/60 via-transparent to-transparent pointer-events-none"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-white border-t border-slate-200 text-xs sm:text-[13px] text-[#102A43]/75 leading-snug">
                {t.hero.imageCaption}
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Institutional Highlights Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.hero.highlights.map((item) => (
            <div key={item.value} className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-[#102A43] tabular-nums">
                {item.value}
              </span>
              <span className="mt-1 text-sm text-[#102A43]/70 leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
