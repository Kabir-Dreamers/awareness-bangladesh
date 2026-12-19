import { useState } from 'react';
import { BarChart3, ExternalLink, Info } from 'lucide-react';
import { STATISTICS_TOPICS } from '../data/statistics';
import type { Language } from '../types';
import type { Translations } from '../i18n/translations';

interface StatisticsSectionProps {
  language: Language;
  t: Translations;
}

export function StatisticsSection({ language, t }: StatisticsSectionProps) {
  const [activeId, setActiveId] = useState<string>(STATISTICS_TOPICS[0].id);

  const activeTopic =
    STATISTICS_TOPICS.find((item) => item.id === activeId) ?? STATISTICS_TOPICS[0];

  const maxChartValue = activeTopic.chartData
    ? Math.max(...activeTopic.chartData.map((d) => d.value), 1)
    : 100;

  return (
    <section id="statistics" className="py-16 lg:py-20 bg-[#F1F5F9]/70 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
            {t.statisticsSection.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A43] tracking-tight text-balance">
            {t.statisticsSection.heading}
          </h2>
          <p className="mt-3 text-base text-[#102A43]/75 leading-relaxed">
            {t.statisticsSection.subheading}
          </p>
        </div>

        {/* Interactive Topic Selector Tabs */}
        <div
          role="tablist"
          aria-label={t.statisticsSection.heading}
          className="mt-8 flex flex-wrap gap-2"
        >
          {STATISTICS_TOPICS.map((topic) => {
            const selected = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(topic.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors min-h-[40px] whitespace-nowrap ${
                  selected
                    ? 'bg-[#102A43] text-white border-[#102A43]'
                    : 'bg-white text-[#102A43]/80 border-slate-200 hover:border-[#2563EB]'
                }`}
              >
                {topic.title[language]}
              </button>
            );
          })}
        </div>

        {/* Active Interactive Data Visualization Card */}
        <div className="mt-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info & Headline Metric */}
            <div className="lg:col-span-5">
              <h3 className="text-xl sm:text-2xl font-bold text-[#102A43]">
                {activeTopic.title[language]}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#102A43]/80 leading-relaxed">
                {activeTopic.summary[language]}
              </p>

              {activeTopic.availability === 'verified' && activeTopic.primaryMetric && (
                <div className="mt-6 p-5 rounded-xl bg-[#F1F5F9] border border-slate-200">
                  <div className="text-3xl sm:text-4xl font-bold text-[#2563EB] font-mono-tabular">
                    {activeTopic.primaryMetric.value}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#102A43]">
                    {activeTopic.primaryMetric.label[language]}
                  </div>
                </div>
              )}

              <dl className="mt-6 space-y-2 text-xs sm:text-[13px] text-[#102A43]/75 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  <dt className="font-semibold text-[#102A43]">
                    {t.statisticsSection.sourceLabel}
                  </dt>
                  <dd>{activeTopic.sourceName[language]}</dd>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <dt className="font-semibold text-[#102A43]">
                    {t.statisticsSection.yearLabel}
                  </dt>
                  <dd className="font-mono-tabular">{activeTopic.sourceYear}</dd>
                </div>
              </dl>

              <div className="mt-4">
                <a
                  href={activeTopic.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <span>{t.statisticsSection.viewSource}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Interactive Chart / Unavailable Notice */}
            <div className="lg:col-span-7">
              {activeTopic.availability === 'verified' && activeTopic.chartData ? (
                <div className="bg-[#F1F5F9]/60 border border-slate-200 rounded-xl p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#102A43]/70">
                      <BarChart3 className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                      <span>{activeTopic.title[language]}</span>
                    </span>
                    <span className="text-xs font-mono-tabular text-[#102A43]/60">
                      {activeTopic.sourceYear}
                    </span>
                  </div>

                  {/* Interactive Responsive Horizontal & Vertical Chart Bars */}
                  <div className="space-y-4">
                    {activeTopic.chartData.map((datum, idx) => {
                      const pct = Math.max(
                        6,
                        Math.min(100, (datum.value / (maxChartValue * 1.1)) * 100)
                      );
                      const barColor =
                        idx === 0
                          ? 'bg-[#102A43]'
                          : idx === 1
                          ? 'bg-[#2563EB]'
                          : idx === 2
                          ? 'bg-[#0D9488]'
                          : 'bg-[#F59E0B]';

                      return (
                        <div key={datum.label.en} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs sm:text-sm gap-3">
                            <span className="font-medium text-[#102A43]">
                              {datum.label[language]}
                            </span>
                            <span className="font-mono-tabular font-bold text-[#102A43] shrink-0">
                              {datum.value}
                              {datum.unit}
                            </span>
                          </div>
                          <div className="w-full h-3.5 bg-white border border-slate-200 rounded-md overflow-hidden">
                            <div
                              className={`h-full ${barColor} rounded-r-md transition-all duration-500`}
                              style={{ width: `${pct}%` }}
                              role="progressbar"
                              aria-valuenow={datum.value}
                              aria-label={datum.label[language]}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Mini Trend Line SVG when trend chart */}
                  {activeTopic.chartType === 'trend' &&
                    activeTopic.chartData.length >= 2 && (
                      <div className="mt-6 pt-5 border-t border-slate-200">
                        <svg
                          viewBox="0 0 400 90"
                          className="w-full h-24 overflow-visible"
                          aria-hidden="true"
                        >
                          <line
                            x1="20"
                            y1="75"
                            x2="380"
                            y2="75"
                            stroke="#cbd5e1"
                            strokeWidth="1"
                          />
                          {(() => {
                            const data = activeTopic.chartData!;
                            const maxV = Math.max(...data.map((d) => d.value), 1);
                            const pts = data.map((d, i) => {
                              const x =
                                30 +
                                (i * 340) / Math.max(data.length - 1, 1);
                              const y = 68 - (d.value / maxV) * 50;
                              return { x, y, val: `${d.value}${d.unit}` };
                            });
                            const pathD = pts
                              .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
                              .join(' ');
                            return (
                              <>
                                <path
                                  d={pathD}
                                  fill="none"
                                  stroke="#2563EB"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                {pts.map((p, i) => (
                                  <g key={i}>
                                    <circle
                                      cx={p.x}
                                      cy={p.y}
                                      r="4.5"
                                      fill="#102A43"
                                      stroke="#ffffff"
                                      strokeWidth="1.5"
                                    />
                                    <text
                                      x={p.x}
                                      y={p.y - 10}
                                      textAnchor="middle"
                                      className="fill-[#102A43] text-[10px] font-semibold font-mono"
                                    >
                                      {p.val}
                                    </text>
                                  </g>
                                ))}
                              </>
                            );
                          })()}
                        </svg>
                      </div>
                    )}
                </div>
              ) : (
                <div className="bg-[#F59E0B]/10 border border-[#F59E0B]/40 rounded-xl p-6 sm:p-8 flex items-start gap-3.5">
                  <Info className="w-6 h-6 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-base font-bold text-[#102A43]">
                      {t.statisticsSection.unavailableTitle}
                    </h4>
                    <p className="mt-2 text-sm text-[#102A43]/85 leading-relaxed">
                      {activeTopic.unavailableNote?.[language]}
                    </p>
                  </div>
                </div>
              )}

              <p className="mt-4 text-xs text-[#102A43]/60 leading-relaxed">
                {t.statisticsSection.methodologyNote}
              </p>
            </div>
          </div>

          {/* All Verified Summary Cards Row for Quick Comparison */}
          <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {STATISTICS_TOPICS.filter((s) => s.availability === 'verified').map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`text-left p-3.5 rounded-xl border transition-colors ${
                  item.id === activeTopic.id
                    ? 'bg-[#102A43] text-white border-[#102A43]'
                    : 'bg-[#F1F5F9]/70 text-[#102A43] border-slate-200 hover:border-[#2563EB]'
                }`}
              >
                <div className="text-lg font-bold font-mono-tabular">
                  {item.primaryMetric?.value}
                </div>
                <div
                  className={`mt-1 text-xs font-medium line-clamp-2 ${
                    item.id === activeTopic.id ? 'text-white/85' : 'text-[#102A43]/75'
                  }`}
                >
                  {item.title[language]}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
