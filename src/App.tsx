import { useCallback, useEffect, useState } from 'react';
import { getProblemBySlug, ALL_PROBLEMS } from './data/problems';
import { TRANSLATIONS } from './i18n/translations';
import type { AppRoute, Language } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemsDirectorySection } from './components/ProblemsDirectorySection';
import { ProblemDetailPage } from './components/ProblemDetailPage';
import { LawsSection } from './components/LawsSection';
import { PreventionSection } from './components/PreventionSection';
import { SupportSection } from './components/SupportSection';
import { StatisticsSection } from './components/StatisticsSection';
import { QuizSection } from './components/QuizSection';
import { CampaignsSection } from './components/CampaignsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HelpReportCenterPage } from './components/HelpReportCenterPage';
import { ReportTrackingPage } from './components/ReportTrackingPage';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { HELP_REPORT_TRANSLATIONS } from './i18n/helpReportTranslations';
import { Footer } from './components/Footer';

function parseRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { page: 'home' };
  if (clean === '/problems') return { page: 'problems' };
  if (clean.startsWith('/problems/')) {
    const slug = clean.slice('/problems/'.length);
    if (slug && getProblemBySlug(slug)) {
      return { page: 'problem-detail', slug };
    }
    return { page: 'problems' };
  }
  if (clean === '/laws') return { page: 'laws' };
  if (clean === '/prevention') return { page: 'prevention' };
  if (clean === '/statistics') return { page: 'statistics' };
  if (clean === '/support') return { page: 'support' };
  if (clean === '/quiz') return { page: 'quiz' };
  if (clean === '/campaigns') return { page: 'campaigns' };
  if (clean === '/about') return { page: 'about' };
  if (clean === '/contact') return { page: 'contact' };
  if (clean === '/help-report') return { page: 'help-report' };
  if (clean === '/report-status') return { page: 'report-status' };
  if (clean === '/admin') return { page: 'admin' };
  return { page: 'home' };
}

function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'problems':
      return '/problems';
    case 'problem-detail':
      return `/problems/${route.slug}`;
    case 'laws':
      return '/laws';
    case 'prevention':
      return '/prevention';
    case 'statistics':
      return '/statistics';
    case 'support':
      return '/support';
    case 'quiz':
      return '/quiz';
    case 'campaigns':
      return '/campaigns';
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'help-report':
      return '/help-report';
    case 'report-status':
      return '/report-status';
    case 'admin':
      return '/admin';
  }
}

function getCurrentRoute(): AppRoute {
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return parseRouteFromPath(hash.slice(1));
  }
  return parseRouteFromPath(window.location.pathname);
}

export default function App() {
  const [language, setLanguage] = useState<Language>('bn');
  const [route, setRoute] = useState<AppRoute>(() => getCurrentRoute());

  const t = TRANSLATIONS[language];

  const handleNavigate = useCallback((nextRoute: AppRoute) => {
    const targetPath = routeToPath(nextRoute);
    const targetHash = `#${targetPath}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onRouteChange = () => {
      setRoute(getCurrentRoute());
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  // Synchronize <html lang> and SEO <title> / <meta description>
  useEffect(() => {
    document.documentElement.lang = language;

    let pageTitle = `${t.brand.name} — ${t.brand.tagline}`;
    let pageDescription = t.hero.description;

    if (route.page === 'problem-detail') {
      const problem = getProblemBySlug(route.slug);
      if (problem) {
        pageTitle = `${problem.title[language]} | ${t.brand.name}`;
        pageDescription = problem.shortDescription[language];
      }
    } else if (route.page === 'problems') {
      pageTitle = `${t.nav.problems} | ${t.brand.name}`;
      pageDescription = t.problemsSection.subheading;
    } else if (route.page === 'laws') {
      pageTitle = `${t.nav.laws} | ${t.brand.name}`;
      pageDescription = t.lawsSection.subheading;
    } else if (route.page === 'prevention') {
      pageTitle = `${t.nav.prevention} | ${t.brand.name}`;
      pageDescription = t.preventionSection.subheading;
    } else if (route.page === 'statistics') {
      pageTitle = `${t.nav.statistics} | ${t.brand.name}`;
      pageDescription = t.statisticsSection.subheading;
    } else if (route.page === 'support') {
      pageTitle = `${t.nav.support} | ${t.brand.name}`;
      pageDescription = t.supportSection.subheading;
    } else if (route.page === 'quiz') {
      pageTitle = `${t.nav.quiz} | ${t.brand.name}`;
      pageDescription = t.quizSection.subheading;
    } else if (route.page === 'campaigns') {
      pageTitle = `${t.nav.campaigns} | ${t.brand.name}`;
      pageDescription = t.campaignsSection.subheading;
    } else if (route.page === 'about') {
      pageTitle = `${t.nav.about} | ${t.brand.name}`;
      pageDescription = t.aboutSection.missionText;
    } else if (route.page === 'contact') {
      pageTitle = `${t.nav.contact} | ${t.brand.name}`;
      pageDescription = t.contactSection.subheading;
    } else if (route.page === 'help-report') {
      const hr = HELP_REPORT_TRANSLATIONS[language];
      pageTitle = `${hr.header.title} | ${t.brand.name}`;
      pageDescription = hr.header.subtitle;
    } else if (route.page === 'report-status') {
      const hr = HELP_REPORT_TRANSLATIONS[language];
      pageTitle = `${hr.tracking.title} | ${t.brand.name}`;
      pageDescription = hr.tracking.subtitle;
    } else if (route.page === 'admin') {
      const hr = HELP_REPORT_TRANSLATIONS[language];
      pageTitle = `${hr.admin.title} | ${t.brand.name}`;
      pageDescription = hr.admin.subtitle;
    }

    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', pageDescription);
    }
  }, [language, route, t]);

  const scrollToHomeProblems = () => {
    const el = document.getElementById('social-problems');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      handleNavigate({ page: 'problems' });
    }
  };

  const activeProblem =
    route.page === 'problem-detail'
      ? getProblemBySlug(route.slug) ?? ALL_PROBLEMS[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102A43]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        route={route}
        onNavigate={handleNavigate}
        t={t}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <>
            <HeroSection
              t={t}
              onNavigate={handleNavigate}
              onScrollToProblems={scrollToHomeProblems}
            />
            <ProblemsDirectorySection
              language={language}
              t={t}
              onNavigate={handleNavigate}
              showAllByDefault={false}
            />
            <LawsSection language={language} t={t} />
            <PreventionSection
              language={language}
              t={t}
              onNavigate={handleNavigate}
            />
            <StatisticsSection language={language} t={t} />
            <SupportSection language={language} t={t} />
            <QuizSection language={language} t={t} />
            <CampaignsSection
              language={language}
              t={t}
              onNavigate={handleNavigate}
            />
            <AboutSection t={t} />
            <ContactSection language={language} t={t} />
          </>
        )}

        {route.page === 'problems' && (
          <ProblemsDirectorySection
            language={language}
            t={t}
            onNavigate={handleNavigate}
            showAllByDefault={true}
          />
        )}

        {route.page === 'problem-detail' && activeProblem && (
          <ProblemDetailPage
            problem={activeProblem}
            language={language}
            t={t}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'laws' && <LawsSection language={language} t={t} />}

        {route.page === 'prevention' && (
          <PreventionSection
            language={language}
            t={t}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'statistics' && (
          <StatisticsSection language={language} t={t} />
        )}

        {route.page === 'support' && (
          <SupportSection language={language} t={t} />
        )}

        {route.page === 'quiz' && <QuizSection language={language} t={t} />}

        {route.page === 'campaigns' && (
          <CampaignsSection
            language={language}
            t={t}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'about' && <AboutSection t={t} />}

        {route.page === 'contact' && (
          <ContactSection language={language} t={t} />
        )}

        {route.page === 'help-report' && (
          <HelpReportCenterPage language={language} onNavigate={handleNavigate} />
        )}

        {route.page === 'report-status' && (
          <ReportTrackingPage language={language} onNavigate={handleNavigate} />
        )}

        {route.page === 'admin' && (
          <AdminDashboardPage language={language} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer language={language} t={t} onNavigate={handleNavigate} />
    </div>
  );
}
