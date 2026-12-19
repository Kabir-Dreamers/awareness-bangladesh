import { BookCheck, Compass, Eye, HeartHandshake, Shield } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface AboutSectionProps {
  t: Translations;
}

export function AboutSection({ t }: AboutSectionProps) {
  const pillars = [
    {
      icon: Compass,
      title: t.aboutSection.missionTitle,
      text: t.aboutSection.missionText,
    },
    {
      icon: Eye,
      title: t.aboutSection.visionTitle,
      text: t.aboutSection.visionText,
    },
    {
      icon: HeartHandshake,
      title: t.aboutSection.whyCreatedTitle,
      text: t.aboutSection.whyCreatedText,
    },
    {
      icon: Shield,
      title: t.aboutSection.importanceTitle,
      text: t.aboutSection.importanceText,
    },
    {
      icon: BookCheck,
      title: t.aboutSection.commitmentTitle,
      text: t.aboutSection.commitmentText,
    },
  ];

  return (
    <section id="about-us" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
            {t.aboutSection.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A43] tracking-tight text-balance">
            {t.aboutSection.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-[#F1F5F9]/60 border border-slate-200"
              >
                <Icon className="w-6 h-6 text-[#2563EB] mb-3" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#102A43]">{item.title}</h3>
                <p className="mt-2 text-sm sm:text-[15px] text-[#102A43]/80 leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}

          <div className="p-6 rounded-xl bg-[#102A43] text-white flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
                {t.brand.name}
              </p>
              <p className="text-base font-semibold leading-relaxed text-white/95">
                {t.aboutSection.nonAffiliationNotice}
              </p>
            </div>
            <p className="mt-4 pt-4 border-t border-white/15 text-xs text-white/70">
              “{t.brand.tagline}”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
