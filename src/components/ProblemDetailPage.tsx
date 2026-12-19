import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Phone,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { ALL_PROBLEMS } from '../data/problems';
import { SUPPORT_SERVICES } from '../data/support';
import type { AppRoute, Language, SocialProblem } from '../types';
import type { Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface ProblemDetailPageProps {
  problem: SocialProblem;
  language: Language;
  t: Translations;
  onNavigate: (route: AppRoute) => void;
}

export function ProblemDetailPage({
  problem,
  language,
  t,
  onNavigate,
}: ProblemDetailPageProps) {
  const currentIndex = ALL_PROBLEMS.findIndex((p) => p.id === problem.id);
  const prevProblem = currentIndex > 0 ? ALL_PROBLEMS[currentIndex - 1] : null;
  const nextProblem =
    currentIndex >= 0 && currentIndex < ALL_PROBLEMS.length - 1
      ? ALL_PROBLEMS[currentIndex + 1]
      : null;

  const relatedSupports = SUPPORT_SERVICES.filter((s) =>
    problem.supportIds.includes(s.id)
  );

  const sectionAnchors = [
    { id: 'sec-intro', label: t.detailPage.sections.intro },
    { id: 'sec-causes', label: t.detailPage.sections.causes },
    { id: 'sec-how', label: t.detailPage.sections.howItHappens },
    { id: 'sec-effects', label: t.detailPage.sections.effects },
    { id: 'sec-legal', label: t.detailPage.sections.legal },
    { id: 'sec-prevention', label: t.detailPage.sections.prevention },
    { id: 'sec-todo', label: t.detailPage.sections.whatToDo },
    { id: 'sec-support', label: t.detailPage.sections.support },
    { id: 'sec-refs', label: t.detailPage.sections.references },
  ];

  const effectEntries: { key: keyof typeof t.detailPage.effectLabels; value: string }[] = [
    { key: 'individual', value: problem.effects.individual[language] },
    { key: 'family', value: problem.effects.family[language] },
    { key: 'children', value: problem.effects.children[language] },
    { key: 'society', value: problem.effects.society[language] },
    { key: 'economy', value: problem.effects.economy[language] },
    { key: 'nationalDevelopment', value: problem.effects.nationalDevelopment[language] },
  ];

  return (
    <article className="bg-white min-h-screen">
      {/* Top Editorial Header */}
      <div className="bg-[#F1F5F9]/75 border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'problems' })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors mb-6 min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.detailPage.backToAll}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-[#102A43]/65 mb-3">
            <span className="font-mono-tabular text-[#0D9488] font-semibold">
              {problem.indexNumber} / 20
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.categories[problem.category]}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.detailPage.lastUpdatedLabel} {problem.lastUpdated[language]}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#102A43] leading-tight text-balance max-w-4xl">
            {problem.title[language]}
          </h1>
          <p className="mt-1.5 text-base sm:text-lg font-medium text-[#102A43]/60">
            {language === 'bn' ? problem.title.en : problem.title.bn}
          </p>
          <p className="mt-4 text-base sm:text-lg text-[#102A43]/80 leading-relaxed max-w-3xl">
            {problem.shortDescription[language]}
          </p>

          {/* Featured Large Photograph */}
          <figure className="mt-8 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <div className="aspect-[16/9] max-h-[520px] w-full bg-[#F1F5F9]">
              <ResilientImage
                src={problem.image}
                alt={problem.imageAlt[language]}
                fallbackTitle={problem.title[language]}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-5 py-3.5 text-xs sm:text-sm text-[#102A43]/75 bg-white border-t border-slate-200 italic">
              {problem.imageCaption[language]}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Main Content + Sticky Sidebar */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Table of Contents */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="bg-[#F1F5F9]/70 border border-slate-200 rounded-xl p-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#102A43]/70 mb-3">
                {t.detailPage.tocTitle}
              </h2>
              <nav aria-label={t.detailPage.tocTitle} className="space-y-1">
                {sectionAnchors.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block px-3 py-2 rounded-lg text-sm text-[#102A43]/80 hover:text-[#2563EB] hover:bg-white transition-colors"
                  >
                    {sec.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Right Editorial Reading Column */}
          <div className="lg:col-span-9 space-y-12 max-w-3xl">
            {/* A. Introduction */}
            <section id="sec-intro" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-[#102A43] pb-3 border-b border-slate-200">
                {t.detailPage.sections.intro}
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-[#102A43]/85 leading-[1.8]">
                {problem.introduction[language]}
              </p>
            </section>

            {/* B. Causes */}
            <section id="sec-causes" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-[#102A43] pb-3 border-b border-slate-200">
                {t.detailPage.sections.causes}
              </h2>
              <ul className="mt-5 space-y-3">
                {problem.causes[language].map((cause, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-base text-[#102A43]/85 leading-relaxed"
                  >
                    <span className="font-mono-tabular text-xs font-semibold text-[#2563EB] mt-1.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* C. How It Happens */}
            <section id="sec-how" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-[#102A43] pb-3 border-b border-slate-200">
                {t.detailPage.sections.howItHappens}
              </h2>
              <div className="mt-5 space-y-3">
                {problem.howItHappens[language].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#F1F5F9]/75 border border-slate-200 text-base text-[#102A43]/85 leading-relaxed"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>

            {/* D. Effects and Consequences */}
            <section id="sec-effects" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-[#102A43] pb-3 border-b border-slate-200">
                {t.detailPage.sections.effects}
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {effectEntries.map((entry) => (
                  <div
                    key={entry.key}
                    className="p-5 rounded-xl bg-white border border-slate-200"
                  >
                    <h3 className="text-sm font-bold text-[#0D9488] mb-2">
                      {t.detailPage.effectLabels[entry.key]}
                    </h3>
                    <p className="text-sm text-[#102A43]/80 leading-relaxed">
                      {entry.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Secondary Contextual Photograph */}
            <figure className="rounded-xl overflow-hidden border border-slate-200 bg-[#F1F5F9]">
              <div className="aspect-[16/9] max-h-[380px] w-full">
                <ResilientImage
                  src={problem.secondaryImage}
                  alt={problem.secondaryImageAlt[language]}
                  fallbackTitle={problem.title[language]}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 bg-white border-t border-slate-200 text-xs sm:text-sm text-[#102A43]/75 italic">
                {problem.secondaryImageCaption[language]}
              </figcaption>
            </figure>

            {/* E. Bangladesh Laws and Punishments */}
            <section id="sec-legal" className="scroll-mt-24">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200">
                <Scale className="w-6 h-6 text-[#2563EB] shrink-0" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-[#102A43]">
                  {t.detailPage.sections.legal}
                </h2>
              </div>

              {/* Classification & Verification Banner */}
              <div
                className={`mt-5 p-4 rounded-xl border text-sm leading-relaxed flex items-start gap-3 ${
                  problem.legal.verificationStatus === 'verification_required'
                    ? 'bg-[#F59E0B]/10 border-[#F59E0B]/40 text-[#102A43]'
                    : problem.legal.isCriminalOffence
                    ? 'bg-[#DC2626]/[0.05] border-[#DC2626]/25 text-[#102A43]'
                    : 'bg-[#0D9488]/[0.06] border-[#0D9488]/25 text-[#102A43]'
                }`}
              >
                <AlertTriangle
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    problem.legal.verificationStatus === 'verification_required'
                      ? 'text-[#F59E0B]'
                      : problem.legal.isCriminalOffence
                      ? 'text-[#DC2626]'
                      : 'text-[#0D9488]'
                  }`}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-semibold">
                    {problem.legal.isCriminalOffence
                      ? t.detailPage.criminalNotice
                      : t.detailPage.socioEconomicNotice}
                  </p>
                  {problem.legal.verificationStatus === 'verification_required' && (
                    <p className="font-semibold text-[#B45309]">
                      {t.detailPage.legalLabels.verificationRequired}
                    </p>
                  )}
                </div>
              </div>

              {/* Legal Specification Table */}
              <dl className="mt-5 divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
                <div className="p-4 sm:px-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-[#102A43]/70">
                    {t.detailPage.legalLabels.lawName}
                  </dt>
                  <dd className="sm:col-span-2 text-sm font-semibold text-[#102A43]">
                    {problem.legal.lawName[language]}
                  </dd>
                </div>
                <div className="p-4 sm:px-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-[#102A43]/70">
                    {t.detailPage.legalLabels.sections}
                  </dt>
                  <dd className="sm:col-span-2 text-sm font-medium text-[#2563EB]">
                    {problem.legal.relevantSections[language]}
                  </dd>
                </div>
                <div className="p-4 sm:px-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-[#102A43]/70">
                    {t.detailPage.legalLabels.definition}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#102A43]/85 leading-relaxed">
                    {problem.legal.legalDefinition[language]}
                  </dd>
                </div>
                <div className="p-4 sm:px-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-[#102A43]/70">
                    {t.detailPage.legalLabels.imprisonment}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#102A43]/90 leading-relaxed">
                    {problem.legal.imprisonment[language]}
                  </dd>
                </div>
                <div className="p-4 sm:px-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-[#102A43]/70">
                    {t.detailPage.legalLabels.penalty}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#102A43]/85 leading-relaxed">
                    {problem.legal.financialPenalty[language]}
                  </dd>
                </div>
                <div className="p-4 sm:px-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-[#102A43]/70">
                    {t.detailPage.legalLabels.responsible}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#102A43]/85 leading-relaxed">
                    {problem.legal.whoIsResponsible[language]}
                  </dd>
                </div>
                <div className="p-4 sm:px-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-[#102A43]/70">
                    {t.detailPage.legalLabels.exceptions}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#102A43]/85 leading-relaxed">
                    {problem.legal.exceptionsAndConditions[language]}
                  </dd>
                </div>
                <div className="p-4 sm:px-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-sm font-semibold text-[#102A43]/70">
                    {t.detailPage.legalLabels.circumstances}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#102A43]/85 leading-relaxed">
                    {problem.legal.circumstanceVariation[language]}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={problem.legal.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>{problem.legal.officialSourceLabel[language]}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 text-xs text-[#102A43]/65 leading-relaxed bg-[#F1F5F9] p-3.5 rounded-lg border border-slate-200">
                {t.detailPage.disclaimer}
              </p>
            </section>

            {/* F. Prevention */}
            <section id="sec-prevention" className="scroll-mt-24">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200">
                <ShieldCheck className="w-6 h-6 text-[#0D9488] shrink-0" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-[#102A43]">
                  {t.detailPage.sections.prevention}
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {problem.prevention[language].map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#0D9488]/[0.05] border border-[#0D9488]/20 text-base text-[#102A43]/85 leading-relaxed"
                  >
                    <span className="font-mono-tabular text-xs font-bold text-[#0D9488] mt-1 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* G. What Should We Do? */}
            <section id="sec-todo" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-[#102A43] pb-3 border-b border-slate-200">
                {t.detailPage.sections.whatToDo}
              </h2>
              <ul className="mt-5 space-y-3">
                {problem.whatToDo[language].map((action, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-base text-[#102A43]/85 leading-relaxed"
                  >
                    <span className="font-mono-tabular text-xs font-semibold text-[#2563EB] mt-1.5 shrink-0">
                      →
                    </span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* H. Help & Support */}
            <section id="sec-support" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-[#102A43] pb-3 border-b border-slate-200">
                {t.detailPage.sections.support}
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedSupports.map((service) => (
                  <div
                    key={service.id}
                    className="p-5 rounded-xl bg-[#F1F5F9]/80 border border-slate-200 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-base font-bold text-[#102A43]">
                        {service.name[language]}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#102A43]/75 leading-relaxed">
                        {service.description[language]}
                      </p>
                      <p className="mt-2 text-xs text-[#102A43]/60">
                        {t.supportSection.hoursLabel} {service.hours[language]}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      {service.phone && (
                        <a
                          href={`tel:${service.phone}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors min-h-[38px]"
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {service.phoneDisplay
                              ? service.phoneDisplay[language]
                              : service.phone}
                          </span>
                        </a>
                      )}
                      <a
                        href={service.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-[#102A43] text-xs font-semibold hover:bg-slate-50 transition-colors min-h-[38px]"
                      >
                        <span>{t.supportSection.visitWebsite}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* I. Official References */}
            <section id="sec-refs" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-[#102A43] pb-3 border-b border-slate-200">
                {t.detailPage.sections.references}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {problem.references.map((ref, idx) => (
                  <li key={idx} className="text-sm">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#2563EB] font-medium hover:underline"
                    >
                      <span>{ref.title[language]}</span>
                      <span className="text-[#102A43]/50 font-normal">
                        ({ref.publisher})
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Prev / Next Topic Navigation */}
            <nav
              aria-label="Topic navigation"
              className="pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {prevProblem ? (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'problem-detail', slug: prevProblem.slug })
                  }
                  className="p-4 rounded-xl border border-slate-200 hover:border-[#2563EB] text-left transition-colors group"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102A43]/60">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.detailPage.prevProblem}
                  </span>
                  <span className="mt-1 block text-base font-bold text-[#102A43] group-hover:text-[#2563EB]">
                    {prevProblem.indexNumber}. {prevProblem.title[language]}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextProblem && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'problem-detail', slug: nextProblem.slug })
                  }
                  className="p-4 rounded-xl border border-slate-200 hover:border-[#2563EB] text-right transition-colors group"
                >
                  <span className="inline-flex items-center justify-end gap-1.5 text-xs font-semibold text-[#102A43]/60">
                    {t.detailPage.nextProblem}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-base font-bold text-[#102A43] group-hover:text-[#2563EB]">
                    {nextProblem.indexNumber}. {nextProblem.title[language]}
                  </span>
                </button>
              )}
            </nav>
          </div>
        </div>
      </div>
    </article>
  );
}
