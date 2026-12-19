import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, Scale, Search } from 'lucide-react';
import { BANGLADESH_LAWS } from '../data/laws';
import type { Language, LegislationRecord } from '../types';
import type { Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface LawsSectionProps {
  language: Language;
  t: Translations;
}

type LawFilter = 'all' | LegislationRecord['category'];

export function LawsSection({ language, t }: LawsSectionProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<LawFilter>('all');

  const filterTabs: { id: LawFilter; label: string }[] = [
    { id: 'all', label: t.lawsSection.filterAll },
    { id: 'women_children', label: t.lawsSection.filterWomen },
    { id: 'criminal', label: t.lawsSection.filterCriminal },
    { id: 'cyber_traffic', label: t.lawsSection.filterCyberTraffic },
    { id: 'labour_governance', label: t.lawsSection.filterLabourGov },
  ];

  const filteredLaws = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BANGLADESH_LAWS.filter((law) => {
      const catMatch = filter === 'all' || law.category === filter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        law.title.bn.toLowerCase().includes(q) ||
        law.title.en.toLowerCase().includes(q) ||
        law.year.includes(q) ||
        law.overview.bn.toLowerCase().includes(q) ||
        law.overview.en.toLowerCase().includes(q) ||
        law.keySections.some(
          (s) =>
            s.offence.bn.toLowerCase().includes(q) ||
            s.offence.en.toLowerCase().includes(q) ||
            s.section.bn.toLowerCase().includes(q) ||
            s.section.en.toLowerCase().includes(q)
        )
      );
    });
  }, [search, filter]);

  return (
    <section id="laws-punishments" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Header with Legal Library Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
              {t.lawsSection.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A43] tracking-tight text-balance">
              {t.lawsSection.heading}
            </h2>
            <p className="mt-3 text-base text-[#102A43]/75 leading-relaxed max-w-2xl">
              {t.lawsSection.subheading}
            </p>

            {/* Legal Disclaimer Box */}
            <div className="mt-5 p-4 rounded-xl bg-[#F1F5F9] border border-slate-200 flex items-start gap-3">
              <Scale className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-[13px] text-[#102A43]/80 leading-relaxed">
                <span className="font-bold text-[#102A43] block mb-0.5">
                  {t.lawsSection.disclaimerTitle}
                </span>
                {t.lawsSection.disclaimerText}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[16/9] bg-[#F1F5F9]">
              <ResilientImage
                src="/src/assets/images/campaign_legal_literacy_1794630705546.jpg"
                alt={
                  language === 'bn'
                    ? 'বাংলাদেশের আইন গ্রন্থ ও সাংবিধানিক নথিপত্র'
                    : 'Bound Bangladeshi legal reference volumes and constitutional documents'
                }
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#102A43]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.lawsSection.searchPlaceholder}
              aria-label={t.lawsSection.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] min-h-[44px]"
            />
          </div>

          <div
            role="tablist"
            aria-label={language === 'bn' ? 'আইনের বিভাগ' : 'Law categories'}
            className="flex flex-wrap items-center gap-1.5 bg-[#F1F5F9] p-1 border border-slate-200 rounded-lg"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                    active
                      ? 'bg-[#102A43] text-white'
                      : 'text-[#102A43]/75 hover:text-[#102A43] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Legislation Cards & Tables */}
        {filteredLaws.length === 0 ? (
          <div className="mt-8 p-8 rounded-xl border border-slate-200 bg-[#F1F5F9]/60 text-center text-sm text-[#102A43]/75">
            {t.lawsSection.noResults}
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {filteredLaws.map((law) => (
              <div
                key={law.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="p-5 sm:p-6 bg-[#F1F5F9]/55 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#102A43]/65 mb-1.5">
                      <span className="font-mono-tabular">{law.actNumber[language]}</span>
                      <span aria-hidden="true">·</span>
                      {law.verificationStatus === 'verification_required' ? (
                        <span className="inline-flex items-center gap-1 text-[#B45309] font-semibold">
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                          {t.lawsSection.verificationRequired}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#0D9488] font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {t.lawsSection.verifiedLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-[#102A43]">
                      {law.title[language]}
                    </h3>
                    <p className="text-xs font-medium text-[#102A43]/55 mt-0.5">
                      {language === 'bn' ? law.title.en : law.title.bn}
                    </p>
                  </div>

                  <a
                    href={law.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-[#2563EB] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start lg:self-center min-h-[38px]"
                  >
                    <span>{t.lawsSection.officialSource}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-sm sm:text-[15px] text-[#102A43]/80 leading-relaxed mb-5">
                    {law.overview[language]}
                  </p>

                  {/* Responsive Structured Table */}
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F1F5F9] border-b border-slate-200 text-xs font-semibold text-[#102A43]/75">
                          <th className="py-3 px-4 w-[18%]">{t.lawsSection.tableHeaders.section}</th>
                          <th className="py-3 px-4 w-[32%]">{t.lawsSection.tableHeaders.offence}</th>
                          <th className="py-3 px-4 w-[24%]">{t.lawsSection.tableHeaders.minPenalty}</th>
                          <th className="py-3 px-4 w-[26%]">{t.lawsSection.tableHeaders.maxPenalty}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {law.keySections.map((sec, idx) => (
                          <tr key={idx} className="hover:bg-[#F1F5F9]/40">
                            <td className="py-3 px-4 font-mono-tabular font-semibold text-[#2563EB] align-top">
                              {sec.section[language]}
                            </td>
                            <td className="py-3 px-4 text-[#102A43] font-medium align-top">
                              {sec.offence[language]}
                            </td>
                            <td className="py-3 px-4 text-[#102A43]/80 align-top">
                              {sec.minPenalty[language]}
                            </td>
                            <td className="py-3 px-4 text-[#102A43] font-medium align-top">
                              {sec.maxPenalty[language]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="mt-4 text-xs sm:text-[13px] text-[#102A43]/75 leading-relaxed">
                    {law.importantNote[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
