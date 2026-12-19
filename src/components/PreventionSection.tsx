import { ArrowRight, ShieldCheck } from 'lucide-react';
import { ALL_PROBLEMS } from '../data/problems';
import type { AppRoute, Language } from '../types';
import type { Translations } from '../i18n/translations';

interface PreventionSectionProps {
  language: Language;
  t: Translations;
  onNavigate: (route: AppRoute) => void;
}

export function PreventionSection({
  language,
  t,
  onNavigate,
}: PreventionSectionProps) {
  const featuredIssueGuides = ALL_PROBLEMS.slice(0, 8);

  return (
    <section id="prevention" className="py-16 lg:py-20 bg-[#F1F5F9]/75 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
            {t.preventionSection.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A43] tracking-tight text-balance">
            {t.preventionSection.heading}
          </h2>
          <p className="mt-3 text-base text-[#102A43]/75 leading-relaxed">
            {t.preventionSection.subheading}
          </p>
        </div>

        {/* 8 Core Civic Prevention Pillars */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.preventionSection.pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tabular text-xs font-semibold text-[#0D9488]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#102A43] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#102A43]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-[#2563EB]">
                {pillar.action}
              </p>
            </div>
          ))}
        </div>

        {/* Issue-Specific Prevention Cards */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#102A43]">
                {t.preventionSection.issueGuideTitle}
              </h3>
              <p className="mt-1 text-sm text-[#102A43]/70">
                {t.preventionSection.issueGuideSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'problems' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline self-start sm:self-auto"
            >
              <span>{t.problemsSection.showAll}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredIssueGuides.map((prob) => (
              <button
                key={prob.id}
                type="button"
                onClick={() => onNavigate({ page: 'problem-detail', slug: prob.slug })}
                className="text-left bg-white rounded-xl border border-slate-200 p-5 hover:border-[#2563EB] transition-colors group flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono-tabular font-semibold text-[#0D9488]">
                    {prob.indexNumber}
                  </span>
                  <h4 className="mt-1 text-base font-bold text-[#102A43] group-hover:text-[#2563EB]">
                    {prob.title[language]}
                  </h4>
                  <p className="mt-2 text-xs text-[#102A43]/75 leading-relaxed line-clamp-3">
                    {prob.prevention[language][0]}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                  {t.problemsSection.readMore}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
