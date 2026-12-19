import { AlertCircle, Clock, ExternalLink, Phone } from 'lucide-react';
import { SUPPORT_SERVICES } from '../data/support';
import type { Language } from '../types';
import type { Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface SupportSectionProps {
  language: Language;
  t: Translations;
}

export function SupportSection({ language, t }: SupportSectionProps) {
  return (
    <section id="help-support" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#DC2626] mb-2">
              {t.supportSection.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A43] tracking-tight text-balance">
              {t.supportSection.heading}
            </h2>
            <p className="mt-3 text-base text-[#102A43]/75 leading-relaxed max-w-2xl">
              {t.supportSection.subheading}
            </p>

            <div className="mt-5 p-4 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/35 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-[13px] text-[#102A43]/85 leading-relaxed">
                {t.supportSection.safetyNotice}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[16/9] bg-[#F1F5F9]">
              <ResilientImage
                src="/src/assets/images/support_helpline_center_1794630706100.jpg"
                alt={t.supportSection.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Support Services Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SUPPORT_SERVICES.map((service) => {
            const isEmergency = service.category === 'emergency';
            return (
              <div
                key={service.id}
                className={`rounded-xl border p-5 flex flex-col justify-between ${
                  isEmergency
                    ? 'bg-[#DC2626]/[0.03] border-[#DC2626]/30'
                    : 'bg-[#F1F5F9]/60 border-slate-200'
                }`}
              >
                <div>
                  {service.phoneDisplay && (
                    <div
                      className={`text-2xl font-bold font-mono-tabular mb-2 ${
                        isEmergency ? 'text-[#DC2626]' : 'text-[#2563EB]'
                      }`}
                    >
                      {service.phoneDisplay[language]}
                    </div>
                  )}

                  <h3 className="text-base font-bold text-[#102A43] leading-snug">
                    {service.name[language]}
                  </h3>

                  <p className="mt-2 text-sm text-[#102A43]/75 leading-relaxed">
                    {service.description[language]}
                  </p>

                  <div className="mt-4 space-y-1.5 text-xs text-[#102A43]/70">
                    <div className="flex items-start gap-1.5">
                      <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0D9488]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-[#102A43]/85">
                          {t.supportSection.hoursLabel}{' '}
                        </strong>
                        {service.hours[language]}
                      </span>
                    </div>
                    <div>
                      <strong className="font-semibold text-[#102A43]/85">
                        {t.supportSection.operatorLabel}{' '}
                      </strong>
                      {service.operator[language]}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
                  {service.phone && (
                    <a
                      href={`tel:${service.phone}`}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-white transition-colors min-h-[40px] whitespace-nowrap ${
                        isEmergency
                          ? 'bg-[#DC2626] hover:bg-[#B91C1C]'
                          : 'bg-[#2563EB] hover:bg-[#1D4ED8]'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.supportSection.callNow}</span>
                    </a>
                  )}
                  <a
                    href={service.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-white border border-slate-300 text-[#102A43] text-xs font-semibold hover:bg-slate-50 transition-colors min-h-[40px] whitespace-nowrap"
                  >
                    <span>{t.supportSection.visitWebsite}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
