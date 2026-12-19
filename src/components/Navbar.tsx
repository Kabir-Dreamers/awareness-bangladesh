import { useState } from 'react';
import { Menu, ShieldAlert, X } from 'lucide-react';
import { HELP_REPORT_TRANSLATIONS } from '../i18n/helpReportTranslations';
import type { AppRoute, Language } from '../types';
import type { Translations } from '../i18n/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  t: Translations;
}

export function Navbar({
  language,
  onLanguageChange,
  route,
  onNavigate,
  t,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const hr = HELP_REPORT_TRANSLATIONS[language];

  const navItems: { label: string; target: AppRoute; activePages: AppRoute['page'][] }[] = [
    { label: t.nav.home, target: { page: 'home' }, activePages: ['home'] },
    { label: t.nav.problems, target: { page: 'problems' }, activePages: ['problems', 'problem-detail'] },
    { label: t.nav.laws, target: { page: 'laws' }, activePages: ['laws'] },
    { label: t.nav.prevention, target: { page: 'prevention' }, activePages: ['prevention'] },
    { label: t.nav.statistics, target: { page: 'statistics' }, activePages: ['statistics'] },
    { label: t.nav.support, target: { page: 'support' }, activePages: ['support'] },
    { label: t.nav.about, target: { page: 'about' }, activePages: ['about'] },
    { label: t.nav.contact, target: { page: 'contact' }, activePages: ['contact'] },
  ];

  const isHelpReportActive =
    route.page === 'help-report' || route.page === 'report-status';

  const handleLinkClick = (target: AppRoute) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-4">
        {/* Zone 1: Civic Brand Mark & Single-Line Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick({ page: 'home' })}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md py-1"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-lg bg-[#102A43] text-white flex items-center justify-center shrink-0"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <circle cx="12" cy="11" r="3" fill="#0D9488" stroke="none" />
            </svg>
          </span>
          <span className="text-base sm:text-lg font-bold tracking-tight text-[#102A43] whitespace-nowrap shrink-0">
            {t.brand.name}
          </span>
        </button>

        {/* Zone 2: Single-Line Navigation Links */}
        <nav aria-label="Primary" className="hidden xl:flex items-center gap-3.5 2xl:gap-5">
          {navItems.map((item) => {
            const isActive = item.activePages.includes(route.page);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[13px] 2xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm ${
                  isActive
                    ? 'text-[#2563EB]'
                    : 'text-[#102A43]/75 hover:text-[#102A43]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Help & Report CTA + Language Switcher + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'help-report' })}
            aria-current={isHelpReportActive ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 min-h-[34px] transition-colors border ${
              isHelpReportActive
                ? 'bg-[#0F766E] text-white border-[#0F766E]'
                : 'bg-[#0D9488] hover:bg-[#0F766E] text-white border-[#0D9488]'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{hr.navLabel}</span>
          </button>

          <div
            role="group"
            aria-label={language === 'bn' ? 'ভাষা নির্বাচন' : 'Select language'}
            className="inline-flex items-center p-0.5 bg-[#F1F5F9] border border-slate-200 rounded-lg shrink-0"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              aria-pressed={language === 'bn'}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[32px] ${
                language === 'bn'
                  ? 'bg-[#102A43] text-white shadow-xs'
                  : 'text-[#102A43]/75 hover:text-[#102A43]'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[32px] ${
                language === 'en'
                  ? 'bg-[#102A43] text-white shadow-xs'
                  : 'text-[#102A43]/75 hover:text-[#102A43]'
              }`}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#102A43] hover:bg-[#F1F5F9] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto shadow-lg"
        >
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'help-report' })}
            className="w-full mb-2 px-3.5 py-2.5 rounded-lg text-sm font-semibold bg-[#0D9488] text-white min-h-[44px] flex items-center justify-center gap-2"
          >
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>{hr.navLabel}</span>
          </button>

          {navItems.map((item) => {
            const isActive = item.activePages.includes(route.page);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center justify-between ${
                  isActive
                    ? 'bg-[#2563EB]/10 text-[#2563EB] font-semibold'
                    : 'text-[#102A43] hover:bg-[#F1F5F9]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 mt-2 border-t border-slate-200 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'report-status' })}
              className="col-span-2 px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#2563EB] bg-[#2563EB]/10 hover:bg-[#2563EB]/15 text-center min-h-[44px]"
            >
              {hr.footerTrackReport}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'quiz' })}
              className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#102A43] bg-[#F1F5F9] hover:bg-slate-200 text-center min-h-[44px]"
            >
              {t.nav.quiz}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'campaigns' })}
              className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#102A43] bg-[#F1F5F9] hover:bg-slate-200 text-center min-h-[44px]"
            >
              {t.nav.campaigns}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
