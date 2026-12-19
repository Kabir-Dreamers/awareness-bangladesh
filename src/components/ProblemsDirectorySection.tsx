import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { ALL_PROBLEMS } from '../data/problems';
import type { AppRoute, Language, ProblemCategory } from '../types';
import type { Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface ProblemsDirectorySectionProps {
  language: Language;
  t: Translations;
  onNavigate: (route: AppRoute) => void;
  showAllByDefault?: boolean;
}

const CATEGORIES: ProblemCategory[] = [
  'all',
  'women_children',
  'crime_safety',
  'economic_social',
  'digital_environment',
];

export function ProblemsDirectorySection({
  language,
  t,
  onNavigate,
  showAllByDefault = false,
}: ProblemsDirectorySectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProblemCategory>('all');
  const [visibleCount, setVisibleCount] = useState(showAllByDefault ? 20 : 8);

  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_PROBLEMS.filter((problem) => {
      const matchesCategory =
        selectedCategory === 'all' || problem.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        problem.title.bn.toLowerCase().includes(q) ||
        problem.title.en.toLowerCase().includes(q) ||
        problem.shortDescription.bn.toLowerCase().includes(q) ||
        problem.shortDescription.en.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  const displayedProblems = filteredProblems.slice(0, visibleCount);
  const hasMore = displayedProblems.length < filteredProblems.length;

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setVisibleCount(showAllByDefault ? 20 : 8);
  };

  return (
    <section id="social-problems" className="py-16 lg:py-20 bg-[#F1F5F9]/70 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
            {t.problemsSection.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A43] tracking-tight text-balance">
            {t.problemsSection.heading}
          </h2>
          <p className="mt-3 text-base text-[#102A43]/75 leading-relaxed">
            {t.problemsSection.subheading}
          </p>
        </div>

        {/* Search & Category Controls */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#102A43]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(20);
              }}
              placeholder={t.problemsSection.searchPlaceholder}
              aria-label={t.problemsSection.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] min-h-[44px]"
            />
          </div>

          <div
            role="tablist"
            aria-label={language === 'bn' ? 'বিভাগ অনুযায়ী ফিল্টার' : 'Filter by category'}
            className="flex flex-wrap items-center gap-1.5 bg-white p-1 border border-slate-200 rounded-lg"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(20);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                    isSelected
                      ? 'bg-[#102A43] text-white'
                      : 'text-[#102A43]/75 hover:text-[#102A43] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {t.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Count Status */}
        <div className="mt-4 flex items-center justify-between text-xs text-[#102A43]/65 tabular-nums">
          <span>
            {t.problemsSection.showingCount
              .replace('{shown}', String(displayedProblems.length))
              .replace('{total}', String(filteredProblems.length))}
          </span>
        </div>

        {/* Cards Grid or Empty State */}
        {displayedProblems.length === 0 ? (
          <div className="mt-8 bg-white border border-slate-200 rounded-xl p-10 text-center max-w-xl mx-auto">
            <h3 className="text-lg font-semibold text-[#102A43]">
              {t.problemsSection.noResultsTitle}
            </h3>
            <p className="mt-2 text-sm text-[#102A43]/70">
              {t.problemsSection.noResultsDesc}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#102A43] text-white text-sm font-medium hover:bg-[#102A43]/90 transition-colors min-h-[40px]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{t.problemsSection.clearFilters}</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedProblems.map((problem) => (
              <motion.article
                key={problem.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35 }}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#2563EB]/50 hover:shadow-md transition-all duration-200"
              >
                <div className="aspect-[4/3] w-full bg-[#F1F5F9] overflow-hidden relative">
                  <ResilientImage
                    src={problem.image}
                    alt={problem.imageAlt[language]}
                    fallbackTitle={problem.title[language]}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  {/* Unboxed zero-pill metadata line */}
                  <div className="flex items-center gap-1.5 text-xs text-[#0D9488] font-medium mb-2">
                    <span className="font-mono-tabular">{problem.indexNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{t.categories[problem.category]}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#102A43] leading-snug">
                    {problem.title[language]}
                  </h3>
                  <p className="text-xs font-medium text-[#102A43]/55 mt-0.5">
                    {language === 'bn' ? problem.title.en : problem.title.bn}
                  </p>

                  <p className="mt-3 text-sm text-[#102A43]/75 leading-relaxed line-clamp-3 flex-1">
                    {problem.shortDescription[language]}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'problem-detail', slug: problem.slug })
                      }
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#F1F5F9] text-[#102A43] text-sm font-semibold group-hover:bg-[#2563EB] group-hover:text-white transition-colors min-h-[42px]"
                    >
                      <span>{t.problemsSection.readMore}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Load More / Show All Buttons */}
        {hasMore && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 6, filteredProblems.length))}
              className="px-6 py-3 rounded-lg bg-[#102A43] text-white text-sm font-semibold hover:bg-[#102A43]/90 transition-colors min-h-[44px]"
            >
              {t.problemsSection.loadMore}
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filteredProblems.length)}
              className="px-6 py-3 rounded-lg bg-white border border-slate-300 text-[#102A43] text-sm font-semibold hover:bg-slate-50 transition-colors min-h-[44px]"
            >
              {t.problemsSection.showAll}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
