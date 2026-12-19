import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Baby,
  Ban,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  FileSearch,
  Globe,
  HeartHandshake,
  HelpCircle,
  Home,
  Lock,
  Phone,
  Scale,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SUPPORT_SERVICES } from '../data/support';
import { HELP_REPORT_TRANSLATIONS } from '../i18n/helpReportTranslations';
import { safeFetchJson } from '../utils/api';
import type {
  AppRoute,
  DangerLevel,
  Language,
  PreferredContactChannel,
  ReportCategory,
  ReportSubmissionResponse,
  ReportType,
  SupportService,
} from '../types';

interface HelpReportCenterPageProps {
  language: Language;
  onNavigate: (route: AppRoute) => void;
}

const REPORT_CATEGORY_LIST: {
  id: ReportCategory;
  icon: typeof Baby;
}[] = [
  { id: 'child_marriage', icon: Users },
  { id: 'dowry', icon: Scale },
  { id: 'domestic_violence', icon: Home },
  { id: 'violence_against_women', icon: ShieldAlert },
  { id: 'child_abuse', icon: Baby },
  { id: 'child_labour', icon: Briefcase },
  { id: 'drug_issues', icon: AlertTriangle },
  { id: 'human_trafficking', icon: HeartHandshake },
  { id: 'cyberbullying', icon: Globe },
  { id: 'sexual_harassment', icon: Ban },
  { id: 'online_fraud', icon: CreditCard },
  { id: 'other', icon: HelpCircle },
];

const CATEGORY_SUPPORT_MAP: Record<ReportCategory, string[]> = {
  child_marriage: ['women-children-109', 'child-helpline-1098', 'govt-info-333', 'national-999'],
  dowry: ['women-children-109', 'legal-aid-16430', 'national-999'],
  domestic_violence: ['women-children-109', 'national-999', 'legal-aid-16430', 'mental-health-16263'],
  violence_against_women: ['women-children-109', 'national-999', 'legal-aid-16430'],
  child_abuse: ['child-helpline-1098', 'women-children-109', 'national-999'],
  child_labour: ['child-helpline-1098', 'legal-aid-16430', 'national-999'],
  drug_issues: ['dnc-rehab', 'mental-health-16263', 'national-999'],
  human_trafficking: ['human-trafficking-mha', 'national-999', 'women-children-109', 'child-helpline-1098'],
  cyberbullying: ['cyber-police', 'women-children-109', 'national-999'],
  sexual_harassment: ['women-children-109', 'national-999', 'legal-aid-16430'],
  online_fraud: ['cyber-police', 'national-999', 'legal-aid-16430'],
  other: ['national-999', 'govt-info-333', 'legal-aid-16430'],
};

export function HelpReportCenterPage({ language, onNavigate }: HelpReportCenterPageProps) {
  const hr = HELP_REPORT_TRANSLATIONS[language];

  // Form state
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [reportType, setReportType] = useState<ReportType>('report_problem');
  const [category, setCategory] = useState<ReportCategory | ''>('');
  const [description, setDescription] = useState('');
  const [generalLocation, setGeneralLocation] = useState('');
  const [immediateDanger, setImmediateDanger] = useState<DangerLevel>('no');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [preferredChannel, setPreferredChannel] = useState<PreferredContactChannel>('none');
  const [contactInfo, setContactInfo] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<ReportSubmissionResponse | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  // Support directory state (merged built-in + server custom resources)
  const [customResources, setCustomResources] = useState<SupportService[]>([]);
  const [directoryCategory, setDirectoryCategory] = useState<'all' | SupportService['category']>('all');

  useEffect(() => {
    let active = true;
    safeFetchJson<{ ok?: boolean; resources?: SupportService[] }>(
      '/api/support-resources',
      undefined,
      language
    ).then((res) => {
      if (active && res.ok && res.data?.ok && Array.isArray(res.data.resources)) {
        setCustomResources(res.data.resources);
      }
    });
    return () => {
      active = false;
    };
  }, [language]);

  const allSupportServices = useMemo(
    () => [...SUPPORT_SERVICES, ...customResources],
    [customResources]
  );

  const filteredServices = useMemo(() => {
    if (directoryCategory === 'all') return allSupportServices;
    return allSupportServices.filter((s) => s.category === directoryCategory);
  }, [allSupportServices, directoryCategory]);

  const emergencyServices = useMemo(
    () =>
      SUPPORT_SERVICES.filter((s) =>
        ['national-999', 'women-children-109', 'child-helpline-1098', 'legal-aid-16430', 'mental-health-16263'].includes(
          s.id
        )
      ),
    []
  );

  const relevantConfirmationResources = useMemo(() => {
    const selectedCat = category || 'other';
    const ids = CATEGORY_SUPPORT_MAP[selectedCat];
    return allSupportServices.filter((s) => ids.includes(s.id));
  }, [allSupportServices, category]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectOption = (option: 'report_problem' | 'request_support' | 'emergency') => {
    if (option === 'emergency') {
      setDirectoryCategory('emergency');
      scrollToSection('verified-directory-section');
      return;
    }
    setConfirmation(null);
    setReportType(option);
    setStep(1);
    setFormError(null);
    scrollToSection('report-form-section');
  };

  const handleToggleAnonymous = (checked: boolean) => {
    setIsAnonymous(checked);
    if (checked) {
      setPreferredChannel('none');
      setContactInfo('');
    }
  };

  const handleNextStep = () => {
    setFormError(null);
    if (step === 1) {
      if (!category) {
        setFormError(hr.form.validationStep1);
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (description.trim().length < 15) {
        setFormError(hr.form.validationDescription);
        return;
      }
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!category) {
      setFormError(hr.form.validationStep1);
      setStep(1);
      return;
    }
    if (description.trim().length < 15) {
      setFormError(hr.form.validationDescription);
      setStep(2);
      return;
    }
    if (!consentAccepted) {
      setFormError(hr.form.validationConsent);
      return;
    }

    setIsSubmitting(true);
    const res = await safeFetchJson<{
      ok?: boolean;
      reportId?: string;
      verificationCode?: string;
      submittedAt?: string;
      error?: string;
    }>(
      '/api/reports',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportType,
          category,
          description: description.trim(),
          generalLocation: generalLocation.trim(),
          immediateDanger,
          preferredChannel: isAnonymous ? 'none' : preferredChannel,
          contactInfo: isAnonymous || preferredChannel === 'none' ? '' : contactInfo.trim(),
          isAnonymous,
          consentAccepted,
          language,
        }),
      },
      language
    );

    if (!res.ok || !res.data?.ok || !res.data.reportId || !res.data.verificationCode || !res.data.submittedAt) {
      setFormError(res.errorMessage || res.data?.error || hr.form.submitErrorFallback);
      setIsSubmitting(false);
      return;
    }

    setConfirmation({
      ok: true,
      reportId: res.data.reportId,
      verificationCode: res.data.verificationCode,
      submittedAt: res.data.submittedAt,
    });
    setDescription('');
    setGeneralLocation('');
    setContactInfo('');
    setConsentAccepted(false);
    setIsSubmitting(false);
    scrollToSection('report-form-section');
  };

  const handleCopyReceipt = async () => {
    if (!confirmation) return;
    const text = `${hr.confirmation.reportIdLabel}: ${confirmation.reportId}\n${hr.confirmation.verificationCodeLabel}: ${confirmation.verificationCode}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedReceipt(true);
      setTimeout(() => setCopiedReceipt(false), 3000);
    } catch {
      // Clipboard API unavailable in restricted iframe
    }
  };

  const handleResetForm = () => {
    setConfirmation(null);
    setStep(1);
    setCategory('');
    setImmediateDanger('no');
    setIsAnonymous(true);
    setPreferredChannel('none');
    setContactInfo('');
    setFormError(null);
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(language === 'bn' ? 'bn-BD' : 'en-GB', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div className="bg-white">
      {/* Hero / Header Section */}
      <section className="bg-[#F1F5F9] border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
                {hr.header.kicker}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#102A43] tracking-tight leading-tight">
                {hr.header.title}
              </h1>
              <p className="mt-2 text-lg sm:text-xl font-semibold text-[#2563EB]">
                “{hr.header.tagline}”
              </p>
              <p className="mt-3 text-base text-[#102A43]/80 leading-relaxed">
                {hr.header.subtitle}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'report-status' })}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 text-[#102A43] text-sm font-semibold hover:bg-slate-50 hover:border-[#2563EB] transition-colors min-h-[44px] shadow-xs"
              >
                <FileSearch className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>{hr.header.trackButton}</span>
              </button>
            </div>
          </div>

          {/* Non-emergency explicit disclaimer */}
          <div
            role="note"
            className="mt-8 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/40 p-4 sm:p-5 flex items-start gap-3.5"
          >
            <AlertCircle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[#102A43]">{hr.header.nonEmergencyTitle}</h2>
              <p className="mt-1 text-xs sm:text-sm text-[#102A43]/85 leading-relaxed">
                {hr.header.nonEmergencyBody}
              </p>
            </div>
          </div>

          {/* Three Main Action Cards */}
          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#102A43]/65 mb-4">
              {hr.options.sectionTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Option A */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:border-[#2563EB]/60 transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
                      {hr.options.report.badge}
                    </span>
                    <span className="w-10 h-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                      <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#102A43]">
                    {hr.options.report.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#102A43]/75 leading-relaxed">
                    {hr.options.report.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectOption('report_problem')}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <span>{hr.options.report.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Option B */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:border-[#0D9488]/60 transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wide text-[#0D9488]">
                      {hr.options.support.badge}
                    </span>
                    <span className="w-10 h-10 rounded-xl bg-[#0D9488]/10 text-[#0D9488] flex items-center justify-center">
                      <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#102A43]">
                    {hr.options.support.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#102A43]/75 leading-relaxed">
                    {hr.options.support.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectOption('request_support')}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <span>{hr.options.support.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Option C */}
              <div className="bg-white rounded-2xl border border-[#DC2626]/30 p-6 flex flex-col justify-between shadow-xs hover:border-[#DC2626] transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wide text-[#DC2626]">
                      {hr.options.emergency.badge}
                    </span>
                    <span className="w-10 h-10 rounded-xl bg-[#DC2626]/10 text-[#DC2626] flex items-center justify-center">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#102A43]">
                    {hr.options.emergency.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#102A43]/75 leading-relaxed">
                    {hr.options.emergency.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectOption('emergency')}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <span>{hr.options.emergency.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Report / Support Submission Form OR Confirmation View */}
      <section id="report-form-section" className="py-14 lg:py-16 border-b border-slate-200 bg-white">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8">
          {confirmation ? (
            /* Safe Submission Confirmation Screen */
            <div className="rounded-2xl border border-[#0D9488]/35 bg-[#F1F5F9]/60 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{hr.confirmation.badge}</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#102A43]">
                {hr.confirmation.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#102A43]/80 leading-relaxed">
                {hr.confirmation.subtitle}
              </p>

              {/* Credentials Box */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white rounded-xl border border-slate-200 p-5">
                <div>
                  <div className="text-xs font-medium text-[#102A43]/60">
                    {hr.confirmation.reportIdLabel}
                  </div>
                  <div className="mt-1 text-lg font-bold font-mono-tabular text-[#102A43]">
                    {confirmation.reportId}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#102A43]/60">
                    {hr.confirmation.verificationCodeLabel}
                  </div>
                  <div className="mt-1 text-lg font-bold font-mono-tabular text-[#2563EB]">
                    {confirmation.verificationCode}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#102A43]/60">
                    {hr.confirmation.submittedAtLabel}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#102A43]">
                    {formatDate(confirmation.submittedAt)}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyReceipt}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#102A43] hover:bg-[#1E3A5F] text-white text-xs sm:text-sm font-semibold transition-colors min-h-[40px]"
                >
                  {copiedReceipt ? (
                    <Check className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{copiedReceipt ? hr.confirmation.copied : hr.confirmation.copyBoth}</span>
                </button>
                <p className="text-xs text-[#B45309] font-medium">
                  {hr.confirmation.saveWarning}
                </p>
              </div>

              {/* What happens next */}
              <div className="mt-7 bg-white rounded-xl border border-slate-200 p-5">
                <h3 className="text-base font-bold text-[#102A43]">
                  {hr.confirmation.nextStepsTitle}
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#102A43]/80">
                  {hr.confirmation.nextSteps.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0 mt-2" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Relevant Verified Support Resources */}
              <div className="mt-6">
                <h3 className="text-sm font-bold text-[#102A43] mb-3">
                  {hr.confirmation.relevantResourcesTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relevantConfirmationResources.map((res) => (
                    <div
                      key={res.id}
                      className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#102A43] truncate">
                          {res.name[language]}
                        </div>
                        <div className="text-xs text-[#102A43]/70 mt-0.5">
                          {res.phoneDisplay ? res.phoneDisplay[language] : res.operator[language]}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {res.phone && (
                          <a
                            href={`tel:${res.phone}`}
                            className="px-3 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold min-h-[36px] inline-flex items-center gap-1"
                          >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{res.phone}</span>
                          </a>
                        )}
                        <a
                          href={res.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={res.name[language]}
                          className="p-2 rounded-lg border border-slate-200 text-[#102A43] hover:bg-slate-50"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'report-status' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold min-h-[44px]"
                >
                  <FileSearch className="w-4 h-4" aria-hidden="true" />
                  <span>{hr.confirmation.trackNowButton}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-[#102A43] hover:bg-slate-50 text-sm font-semibold min-h-[44px]"
                >
                  <span>{hr.confirmation.submitAnotherButton}</span>
                </button>
              </div>
            </div>
          ) : (
            /* 3-Step Report & Support Form */
            <div>
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight">
                  {hr.form.sectionTitle}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#102A43]/75 leading-relaxed">
                  {hr.form.sectionSubtitle}
                </p>
              </div>

              {/* Step Progress Bar */}
              <div className="mt-7 grid grid-cols-3 gap-3" aria-label="Form progress">
                {hr.form.steps.map((label, idx) => {
                  const stepNum = (idx + 1) as 1 | 2 | 3;
                  const isCurrent = step === stepNum;
                  const isDone = step > stepNum;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => {
                        if (stepNum < step) {
                          setFormError(null);
                          setStep(stepNum);
                        }
                      }}
                      className={`text-left rounded-xl border p-3 transition-colors ${
                        isCurrent
                          ? 'border-[#2563EB] bg-[#2563EB]/[0.05]'
                          : isDone
                          ? 'border-[#0D9488]/40 bg-[#0D9488]/[0.04] cursor-pointer'
                          : 'border-slate-200 bg-[#F1F5F9]/60 cursor-default'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className={isCurrent ? 'text-[#2563EB]' : isDone ? 'text-[#0D9488]' : 'text-[#102A43]/55'}>
                          {hr.form.stepPrefix} {stepNum}/3
                        </span>
                        {isDone && <CheckCircle2 className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />}
                      </div>
                      <div className="mt-1 text-xs sm:text-sm font-bold text-[#102A43] truncate">
                        {label}
                      </div>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-slate-200 bg-[#F1F5F9]/40 p-5 sm:p-7">
                {formError && (
                  <div
                    role="alert"
                    className="mb-5 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/35 px-4 py-3 text-sm font-medium text-[#B91C1C] flex items-start gap-2.5"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                {/* STEP 1: Report Type + 12 Category Cards */}
                {step === 1 && (
                  <div className="space-y-7">
                    <div>
                      <span className="block text-sm font-bold text-[#102A43] mb-3">
                        {hr.form.reportTypeLabel}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(['report_problem', 'request_support'] as ReportType[]).map((typeKey) => {
                          const selected = reportType === typeKey;
                          return (
                            <button
                              key={typeKey}
                              type="button"
                              onClick={() => setReportType(typeKey)}
                              aria-pressed={selected}
                              className={`text-left rounded-xl border p-4 transition-colors ${
                                selected
                                  ? 'border-[#2563EB] bg-white ring-2 ring-[#2563EB]/20'
                                  : 'border-slate-200 bg-white/80 hover:border-slate-300'
                              }`}
                            >
                              <div className="text-sm font-bold text-[#102A43]">
                                {hr.reportTypes[typeKey].label}
                              </div>
                              <div className="mt-1 text-xs text-[#102A43]/70">
                                {hr.reportTypes[typeKey].desc}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-sm font-bold text-[#102A43] mb-3">
                        {hr.form.categoryLabel}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {REPORT_CATEGORY_LIST.map((item) => {
                          const Icon = item.icon;
                          const selected = category === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setCategory(item.id);
                                setFormError(null);
                              }}
                              aria-pressed={selected}
                              className={`text-left rounded-xl border p-4 transition-all flex items-start gap-3 ${
                                selected
                                  ? 'border-[#2563EB] bg-white ring-2 ring-[#2563EB]/20 shadow-xs'
                                  : 'border-slate-200 bg-white hover:border-[#2563EB]/45'
                              }`}
                            >
                              <span
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                  selected
                                    ? 'bg-[#2563EB] text-white'
                                    : 'bg-[#F1F5F9] text-[#102A43]'
                                }`}
                              >
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </span>
                              <div className="min-w-0">
                                <div className="text-sm font-bold text-[#102A43]">
                                  {hr.categories[item.id].label}
                                </div>
                                <p className="mt-1 text-xs text-[#102A43]/70 leading-snug">
                                  {hr.categories[item.id].hint}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: Description, General Location, Immediate Danger Alert */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="hr-description"
                        className="block text-sm font-bold text-[#102A43] mb-1.5"
                      >
                        {hr.form.descriptionLabel} *
                      </label>
                      <textarea
                        id="hr-description"
                        rows={5}
                        maxLength={3000}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder={hr.form.descriptionPlaceholder}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      />
                      <p className="mt-1.5 text-xs text-[#102A43]/70 flex items-start gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{hr.form.descriptionSafetyTip}</span>
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="hr-location"
                        className="block text-sm font-bold text-[#102A43] mb-1.5"
                      >
                        {hr.form.locationLabel}
                      </label>
                      <input
                        id="hr-location"
                        type="text"
                        maxLength={120}
                        value={generalLocation}
                        onChange={(e) => setGeneralLocation(e.target.value)}
                        placeholder={hr.form.locationPlaceholder}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#2563EB] min-h-[44px]"
                      />
                      <p className="mt-1 text-xs text-[#102A43]/65">{hr.form.locationHint}</p>
                    </div>

                    <div>
                      <span className="block text-sm font-bold text-[#102A43] mb-2.5">
                        {hr.form.dangerLabel} *
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {(['yes', 'no', 'unsure'] as DangerLevel[]).map((level) => {
                          const selected = immediateDanger === level;
                          const isDangerYes = level === 'yes';
                          return (
                            <button
                              key={level}
                              type="button"
                              onClick={() => setImmediateDanger(level)}
                              aria-pressed={selected}
                              className={`text-left rounded-xl border p-4 transition-colors ${
                                selected
                                  ? isDangerYes
                                    ? 'border-[#DC2626] bg-[#DC2626]/[0.05] ring-2 ring-[#DC2626]/20'
                                    : 'border-[#2563EB] bg-white ring-2 ring-[#2563EB]/20'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div
                                className={`text-sm font-bold ${
                                  selected && isDangerYes ? 'text-[#DC2626]' : 'text-[#102A43]'
                                }`}
                              >
                                {hr.dangerOptions[level].label}
                              </div>
                              <div className="mt-1 text-xs text-[#102A43]/70">
                                {hr.dangerOptions[level].desc}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Immediate Danger Prominent Alert */}
                      {immediateDanger === 'yes' && (
                        <div
                          role="alert"
                          className="mt-4 rounded-xl bg-[#DC2626]/[0.06] border-2 border-[#DC2626] p-5"
                        >
                          <div className="flex items-start gap-3">
                            <AlertTriangle className="w-6 h-6 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                            <div className="flex-1">
                              <h3 className="text-base font-bold text-[#B91C1C]">
                                {hr.form.dangerAlertTitle}
                              </h3>
                              <p className="mt-1.5 text-sm font-semibold text-[#102A43] leading-relaxed">
                                {hr.form.dangerAlertExact}
                              </p>
                              <div className="mt-4">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#102A43]/70 mb-2">
                                  {hr.form.dangerAlertNumbersTitle}
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                  {emergencyServices.map((srv) => (
                                    <a
                                      key={srv.id}
                                      href={srv.phone ? `tel:${srv.phone}` : srv.website}
                                      className="flex items-center justify-between gap-2 rounded-lg bg-white border border-[#DC2626]/30 px-3 py-2.5 hover:bg-[#DC2626] hover:text-white group transition-colors"
                                    >
                                      <div className="min-w-0">
                                        <div className="text-sm font-bold font-mono-tabular text-[#DC2626] group-hover:text-white">
                                          {srv.phoneDisplay?.[language] ?? srv.phone}
                                        </div>
                                        <div className="text-xs text-[#102A43]/80 group-hover:text-white/90 truncate">
                                          {srv.name[language]}
                                        </div>
                                      </div>
                                      <Phone className="w-4 h-4 shrink-0 text-[#DC2626] group-hover:text-white" aria-hidden="true" />
                                    </a>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 3: Anonymity, Optional Contact, Privacy Notice & Consent */}
                {step === 3 && (
                  <div className="space-y-6">
                    {/* Anonymous toggle */}
                    <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5">
                      <label className="flex items-start gap-3.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isAnonymous}
                          onChange={(e) => handleToggleAnonymous(e.target.checked)}
                          className="mt-1 w-5 h-5 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488]"
                        />
                        <div>
                          <div className="text-sm font-bold text-[#102A43]">
                            {hr.form.anonymousLabel}
                          </div>
                          <p className="mt-1 text-xs sm:text-sm text-[#102A43]/75 leading-relaxed">
                            {hr.form.anonymousDesc}
                          </p>
                          {isAnonymous && (
                            <p className="mt-2 text-xs font-semibold text-[#0D9488] flex items-center gap-1.5">
                              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                              <span>{hr.form.anonymousActiveBadge}</span>
                            </p>
                          )}
                        </div>
                      </label>
                    </div>

                    {/* Optional Contact Channel & Safe Contact Field (Hidden when Anonymous) */}
                    {!isAnonymous && (
                      <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
                        <div>
                          <label
                            htmlFor="hr-channel"
                            className="block text-sm font-bold text-[#102A43] mb-1.5"
                          >
                            {hr.form.channelLabel}
                          </label>
                          <select
                            id="hr-channel"
                            value={preferredChannel}
                            onChange={(e) => {
                              const next = e.target.value as PreferredContactChannel;
                              setPreferredChannel(next);
                              if (next === 'none') setContactInfo('');
                            }}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#102A43] min-h-[44px]"
                          >
                            {(['none', 'phone', 'email', 'messaging'] as PreferredContactChannel[]).map(
                              (ch) => (
                                <option key={ch} value={ch}>
                                  {hr.channels[ch]}
                                </option>
                              )
                            )}
                          </select>
                        </div>

                        {preferredChannel !== 'none' && (
                          <div>
                            <label
                              htmlFor="hr-contact-info"
                              className="block text-sm font-bold text-[#102A43] mb-1.5"
                            >
                              {hr.form.contactInfoLabel}
                            </label>
                            <input
                              id="hr-contact-info"
                              type="text"
                              maxLength={160}
                              value={contactInfo}
                              onChange={(e) => setContactInfo(e.target.value)}
                              placeholder={hr.form.contactInfoPlaceholder}
                              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#102A43] min-h-[44px]"
                            />
                            <p className="mt-1 text-xs text-[#102A43]/65">{hr.form.contactInfoHint}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Privacy & Confidentiality Notice */}
                    <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5">
                      <h3 className="text-sm font-bold text-[#102A43] flex items-center gap-2">
                        <Shield className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                        <span>{hr.form.privacyTitle}</span>
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs sm:text-[13px] text-[#102A43]/80 leading-relaxed">
                        {hr.form.privacyBullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0 mt-1.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <label className="mt-4 pt-4 border-t border-slate-200 flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={consentAccepted}
                          onChange={(e) => setConsentAccepted(e.target.checked)}
                          className="mt-0.5 w-5 h-5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                        />
                        <span className="text-sm font-semibold text-[#102A43]">
                          {hr.form.consentLabel} *
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Navigation / Submit Footer */}
                <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between gap-3">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setFormError(null);
                        setStep((prev) => (prev - 1) as 1 | 2);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-[#102A43] text-sm font-semibold hover:bg-slate-50 min-h-[44px]"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>{hr.form.prevStep}</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold min-h-[44px]"
                    >
                      <span>{hr.form.nextStep}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-60 text-white text-sm font-semibold min-h-[44px]"
                    >
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      <span>{isSubmitting ? hr.form.submittingButton : hr.form.submitButton}</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Verified Help & Support Directory */}
      <section
        id="verified-directory-section"
        className="py-14 lg:py-16 bg-[#F1F5F9]/60 border-b border-slate-200"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB] mb-1.5">
              {hr.directory.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight">
              {hr.directory.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#102A43]/75 leading-relaxed">
              {hr.directory.subtitle}
            </p>
          </div>

          {/* Filter tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {(
              [
                'all',
                'emergency',
                'women_children',
                'legal_aid',
                'cyber_narcotics',
                'governance',
                'mental_health',
              ] as const
            ).map((cat) => {
              const active = directoryCategory === cat;
              const label =
                cat === 'all' ? hr.directory.allFilter : hr.directory.categoryLabels[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDirectoryCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors min-h-[38px] ${
                    active
                      ? 'bg-[#102A43] text-white'
                      : 'bg-white border border-slate-200 text-[#102A43]/80 hover:border-[#2563EB]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredServices.map((service) => {
              const isEmergency = service.category === 'emergency';
              return (
                <div
                  key={service.id}
                  className={`rounded-xl border p-5 flex flex-col justify-between bg-white ${
                    isEmergency ? 'border-[#DC2626]/35' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className={isEmergency ? 'text-[#DC2626]' : 'text-[#0D9488]'}>
                        {hr.directory.categoryLabels[service.category]}
                      </span>
                      {service.isCustom && (
                        <span className="text-[#2563EB]">{hr.directory.verifiedBadge}</span>
                      )}
                    </div>

                    {service.phoneDisplay && (
                      <div
                        className={`mt-2 text-2xl font-bold font-mono-tabular ${
                          isEmergency ? 'text-[#DC2626]' : 'text-[#2563EB]'
                        }`}
                      >
                        {service.phoneDisplay[language]}
                      </div>
                    )}

                    <h3 className="mt-1.5 text-base font-bold text-[#102A43]">
                      {service.name[language]}
                    </h3>
                    <p className="mt-2 text-sm text-[#102A43]/75 leading-relaxed">
                      {service.description[language]}
                    </p>

                    <div className="mt-4 space-y-1 text-xs text-[#102A43]/70">
                      <div className="flex items-start gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong className="text-[#102A43]">{hr.directory.hoursLabel} </strong>
                          {service.hours[language]}
                        </span>
                      </div>
                      <div>
                        <strong className="text-[#102A43]">{hr.directory.operatorLabel} </strong>
                        {service.operator[language]}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-2">
                    {service.phone && (
                      <a
                        href={`tel:${service.phone}`}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-white min-h-[40px] ${
                          isEmergency
                            ? 'bg-[#DC2626] hover:bg-[#B91C1C]'
                            : 'bg-[#2563EB] hover:bg-[#1D4ED8]'
                        }`}
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{hr.directory.callNow}</span>
                      </a>
                    )}
                    <a
                      href={service.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#F1F5F9] hover:bg-slate-200 text-[#102A43] text-xs font-semibold min-h-[40px]"
                    >
                      <span>{hr.directory.visitPortal}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Safety Information Section */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-1.5">
              {hr.safety.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight">
              {hr.safety.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#102A43]/75 leading-relaxed">
              {hr.safety.subtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {hr.safety.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-[#F1F5F9]/50 p-5"
              >
                <h3 className="text-base font-bold text-[#102A43]">{card.title}</h3>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#102A43]/80 leading-relaxed">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0 mt-2" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
