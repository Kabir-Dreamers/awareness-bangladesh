import { ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { ALL_PROBLEMS } from '../data/problems';
import { HELP_REPORT_TRANSLATIONS } from '../i18n/helpReportTranslations';
import type { AppRoute, Language } from '../types';
import type { Translations } from '../i18n/translations';

interface FooterProps {
  language: Language;
  t: Translations;
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ language, t, onNavigate }: FooterProps) {
  const featuredIssues = ALL_PROBLEMS.slice(0, 6);
  const hr = HELP_REPORT_TRANSLATIONS[language];

  return (
    <footer className="bg-[#102A43] text-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Mission */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="flex items-center gap-2.5 text-left"
            >
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center shrink-0"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <circle cx="12" cy="11" r="3" fill="#0D9488" stroke="none" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight">
                {t.brand.name}
              </span>
            </button>

            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-sm">
              {t.footer.mission}
            </p>
            <p className="mt-3 text-sm font-semibold text-[#0D9488]">
              “{t.brand.footerTagline}”
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:text-white transition-colors">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'prevention' })} className="hover:text-white transition-colors">
                  {t.nav.prevention}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'statistics' })} className="hover:text-white transition-colors">
                  {t.nav.statistics}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'quiz' })} className="hover:text-white transition-colors">
                  {t.nav.quiz}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'campaigns' })} className="hover:text-white transition-colors">
                  {t.nav.campaigns}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'about' })} className="hover:text-white transition-colors">
                  {t.nav.about}
                </button>
              </li>
            </ul>
          </div>

          {/* Social Problem Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
              {t.footer.topIssues}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {featuredIssues.map((prob) => (
                <li key={prob.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'problem-detail', slug: prob.slug })}
                    className="hover:text-white transition-colors text-left"
                  >
                    {prob.indexNumber}. {prob.title[language]}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'problems' })}
                  className="text-[#38BDF8] hover:underline font-medium"
                >
                  {t.problemsSection.showAll} →
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
              {t.footer.legalSupport}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'help-report' })} className="text-[#34D399] font-semibold hover:underline">
                  {hr.footerHelpCenter}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'report-status' })} className="hover:text-white transition-colors">
                  {hr.footerTrackReport}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'laws' })} className="hover:text-white transition-colors">
                  {t.nav.laws}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'support' })} className="hover:text-white transition-colors">
                  {t.nav.support}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ page: 'admin' })} className="text-white/60 hover:text-white transition-colors text-xs">
                  {hr.footerAdminPortal}
                </button>
              </li>
              <li>
                <a
                  href="http://bdlaws.minlaw.gov.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Laws of Bangladesh (bdlaws)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-2 flex items-center gap-2 text-xs text-white/75">
                <Phone className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                <span>999 · 109 · 1098 · 16430 · 106</span>
              </li>
              <li className="flex items-center gap-2 text-xs text-white/75">
                <Mail className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                <span>{t.footer.contactEmail}</span>
              </li>
              <li className="flex items-center gap-2 text-xs text-white/75">
                <MapPin className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                <span>{t.footer.contactLocation}</span>
              </li>
            </ul>

            {/* Official Civic Links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://bangladesh.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bangladesh National Portal"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                aria-label={t.nav.contact}
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/65">
          <p>{t.footer.copyright}</p>
          <p className="max-w-xl leading-relaxed">{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
