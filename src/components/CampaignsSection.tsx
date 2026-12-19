import { ArrowRight } from 'lucide-react';
import { AWARENESS_CAMPAIGNS } from '../data/campaigns';
import type { AppRoute, Language } from '../types';
import type { Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface CampaignsSectionProps {
  language: Language;
  t: Translations;
  onNavigate: (route: AppRoute) => void;
}

export function CampaignsSection({
  language,
  t,
  onNavigate,
}: CampaignsSectionProps) {
  return (
    <section id="campaigns" className="py-16 lg:py-20 bg-[#F1F5F9]/75 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
            {t.campaignsSection.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A43] tracking-tight text-balance">
            {t.campaignsSection.heading}
          </h2>
          <p className="mt-3 text-base text-[#102A43]/75 leading-relaxed">
            {t.campaignsSection.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AWARENESS_CAMPAIGNS.map((campaign) => (
            <article
              key={campaign.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full bg-[#F1F5F9] overflow-hidden">
                  <ResilientImage
                    src={campaign.image}
                    alt={campaign.imageAlt[language]}
                    fallbackTitle={campaign.title[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-xs font-semibold text-[#0D9488] mb-1.5">
                    “{campaign.slogan[language]}”
                  </p>
                  <h3 className="text-lg font-bold text-[#102A43] leading-snug">
                    {campaign.title[language]}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#102A43]/75 leading-relaxed">
                    {campaign.description[language]}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-[#102A43]/70 mb-2">
                      {t.campaignsSection.takeActionLabel}
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#102A43]/80">
                      {campaign.actionSteps[language].map((step, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#2563EB] font-bold">·</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'problem-detail', slug: campaign.problemSlug })
                  }
                  className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#F1F5F9] text-[#102A43] text-sm font-semibold hover:bg-[#2563EB] hover:text-white transition-colors min-h-[42px]"
                >
                  <span>{t.campaignsSection.learnIssue}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
