import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
} from 'lucide-react';
import { HELP_REPORT_TRANSLATIONS } from '../i18n/helpReportTranslations';
import { safeFetchJson } from '../utils/api';
import type {
  AdminReportRecord,
  AppRoute,
  DangerLevel,
  Language,
  ReportCategory,
  ReportStatus,
  SupportService,
} from '../types';

interface AdminDashboardPageProps {
  language: Language;
  onNavigate: (route: AppRoute) => void;
}

const REPORT_CATEGORIES: ReportCategory[] = [
  'child_marriage',
  'dowry',
  'domestic_violence',
  'violence_against_women',
  'child_abuse',
  'child_labour',
  'drug_issues',
  'human_trafficking',
  'cyberbullying',
  'sexual_harassment',
  'online_fraud',
  'other',
];

const REPORT_STATUSES: ReportStatus[] = [
  'submitted',
  'under_review',
  'support_provided',
  'referred_verified',
  'closed',
];

export function AdminDashboardPage({ language, onNavigate }: AdminDashboardPageProps) {
  const hr = HELP_REPORT_TRANSLATIONS[language];

  // Auth state — Bearer token stored ONLY in React state memory
  const [authStatusLoaded, setAuthStatusLoaded] = useState(false);
  const [isConfigured, setIsConfigured] = useState(true);
  const [usingEnvPasscode, setUsingEnvPasscode] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  // Setup / Login form inputs
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard tabs & data
  const [activeTab, setActiveTab] = useState<'reports' | 'resources'>('reports');
  const [reports, setReports] = useState<AdminReportRecord[]>([]);
  const [loadingReports, setLoadingReports] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  // Filters
  const [filterCategory, setFilterCategory] = useState<'all' | ReportCategory>('all');
  const [filterUrgency, setFilterUrgency] = useState<'all' | DangerLevel>('all');
  const [filterDateFrom, setFilterDateFrom] = useState('');

  // Selected report edit draft
  const [draftStatus, setDraftStatus] = useState<ReportStatus>('submitted');
  const [draftPublicNote, setDraftPublicNote] = useState('');
  const [draftInternalNote, setDraftInternalNote] = useState('');
  const [savingReport, setSavingReport] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Custom support resources
  const [customResources, setCustomResources] = useState<SupportService[]>([]);
  const [resCategory, setResCategory] = useState<SupportService['category']>('women_children');
  const [resNameBn, setResNameBn] = useState('');
  const [resNameEn, setResNameEn] = useState('');
  const [resDescBn, setResDescBn] = useState('');
  const [resDescEn, setResDescEn] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resWebsite, setResWebsite] = useState('https://');
  const [resHoursBn, setResHoursBn] = useState('');
  const [resHoursEn, setResHoursEn] = useState('');
  const [resOperatorBn, setResOperatorBn] = useState('');
  const [resOperatorEn, setResOperatorEn] = useState('');
  const [resError, setResError] = useState<string | null>(null);
  const [resSubmitting, setResSubmitting] = useState(false);

  useEffect(() => {
    safeFetchJson<{
      ok?: boolean;
      configured?: boolean;
      usingEnvPasscode?: boolean;
    }>('/api/admin/auth-status', undefined, language)
      .then((res) => {
        if (res.ok && res.data?.ok) {
          setIsConfigured(Boolean(res.data.configured));
          setUsingEnvPasscode(Boolean(res.data.usingEnvPasscode));
        } else if (res.isStaticHost) {
          setAuthError(res.errorMessage || null);
        }
      })
      .finally(() => setAuthStatusLoaded(true));
  }, [language]);

  const fetchReports = useCallback(
    async (authToken: string) => {
      setLoadingReports(true);
      try {
        const params = new URLSearchParams();
        params.set('category', filterCategory);
        params.set('urgency', filterUrgency);
        if (filterDateFrom) params.set('dateFrom', filterDateFrom);

        const res = await safeFetchJson<{ ok?: boolean; reports?: AdminReportRecord[] }>(
          `/api/admin/reports?${params.toString()}`,
          {
            headers: { Authorization: `Bearer ${authToken}` },
          },
          language
        );
        if (res.status === 401) {
          setToken(null);
          setReports([]);
          return;
        }
        if (res.ok && res.data?.ok && Array.isArray(res.data.reports)) {
          setReports(res.data.reports);
        }
      } finally {
        setLoadingReports(false);
      }
    },
    [filterCategory, filterDateFrom, filterUrgency, language]
  );

  const fetchCustomResources = useCallback(async () => {
    const res = await safeFetchJson<{ ok?: boolean; resources?: SupportService[] }>(
      '/api/support-resources',
      undefined,
      language
    );
    if (res.ok && res.data?.ok && Array.isArray(res.data.resources)) {
      setCustomResources(res.data.resources);
    }
  }, [language]);

  useEffect(() => {
    if (!token) return;
    fetchReports(token);
    fetchCustomResources();
  }, [token, fetchReports, fetchCustomResources]);

  const selectedReport = reports.find((r) => r.reportId === selectedReportId) ?? null;

  useEffect(() => {
    if (selectedReport) {
      setDraftStatus(selectedReport.status);
      setDraftPublicNote(selectedReport.publicGuidanceNote);
      setDraftInternalNote(selectedReport.internalNotes);
      setSaveFeedback(null);
      setConfirmDeleteId(null);
    }
  }, [selectedReport]);

  const handleSetupPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcodeInput.trim().length < 8) {
      setAuthError(hr.admin.lengthError);
      return;
    }
    if (passcodeInput.trim() !== confirmPasscodeInput.trim()) {
      setAuthError(hr.admin.mismatchError);
      return;
    }
    setAuthSubmitting(true);
    const res = await safeFetchJson<{ ok?: boolean; token?: string; error?: string }>(
      '/api/admin/setup',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passcodeInput.trim() }),
      },
      language
    );
    if (!res.ok || !res.data?.ok || !res.data.token) {
      setAuthError(res.errorMessage || res.data?.error || 'Setup failed.');
      setAuthSubmitting(false);
      return;
    }
    setIsConfigured(true);
    setToken(res.data.token);
    setPasscodeInput('');
    setConfirmPasscodeInput('');
    setAuthSubmitting(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    const res = await safeFetchJson<{ ok?: boolean; token?: string; error?: string }>(
      '/api/admin/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passcodeInput.trim() }),
      },
      language
    );
    if (!res.ok || !res.data?.ok || !res.data.token) {
      setAuthError(res.errorMessage || res.data?.error || 'Authentication failed.');
      setAuthSubmitting(false);
      return;
    }
    setToken(res.data.token);
    setPasscodeInput('');
    setAuthSubmitting(false);
  };

  const handleSignOut = () => {
    setToken(null);
    setReports([]);
    setSelectedReportId(null);
  };

  const handleSaveReportChanges = async () => {
    if (!token || !selectedReport) return;
    setSavingReport(true);
    setSaveFeedback(null);
    const res = await safeFetchJson<{ ok?: boolean }>(
      `/api/admin/reports/${selectedReport.reportId}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: draftStatus,
          publicGuidanceNote: draftPublicNote,
          internalNotes: draftInternalNote,
        }),
      },
      language
    );
    if (res.status === 401) {
      handleSignOut();
      setSavingReport(false);
      return;
    }
    if (res.ok && res.data?.ok) {
      setSaveFeedback(hr.admin.savedSuccess);
      await fetchReports(token);
    }
    setSavingReport(false);
  };

  const handleDeleteReport = async (id: string) => {
    if (!token) return;
    const res = await safeFetchJson<{ ok?: boolean }>(
      `/api/admin/reports/${id}`,
      {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      },
      language
    );
    if (res.status === 401) {
      handleSignOut();
      return;
    }
    if (res.ok) {
      setSelectedReportId(null);
      setConfirmDeleteId(null);
      await fetchReports(token);
    }
  };

  const handleAddResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setResError(null);
    setResSubmitting(true);
    const res = await safeFetchJson<{ ok?: boolean; error?: string }>(
      '/api/admin/support-resources',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          category: resCategory,
          nameBn: resNameBn,
          nameEn: resNameEn,
          descBn: resDescBn,
          descEn: resDescEn,
          phone: resPhone,
          website: resWebsite,
          hoursBn: resHoursBn,
          hoursEn: resHoursEn,
          operatorBn: resOperatorBn,
          operatorEn: resOperatorEn,
        }),
      },
      language
    );
    if (!res.ok || !res.data?.ok) {
      setResError(res.errorMessage || res.data?.error || 'Could not add resource.');
      setResSubmitting(false);
      return;
    }
    setResNameBn('');
    setResNameEn('');
    setResDescBn('');
    setResDescEn('');
    setResPhone('');
    setResWebsite('https://');
    setResHoursBn('');
    setResHoursEn('');
    setResOperatorBn('');
    setResOperatorEn('');
    await fetchCustomResources();
    setResSubmitting(false);
  };

  const handleRemoveResource = async (id: string) => {
    if (!token) return;
    const res = await safeFetchJson<{ ok?: boolean }>(
      `/api/admin/support-resources/${id}`,
      {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      },
      language
    );
    if (res.ok) {
      await fetchCustomResources();
    }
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
    <section className="py-12 lg:py-16 bg-[#F1F5F9]/60 min-h-[75vh]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'help-report' })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline min-h-[36px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{hr.admin.backToHelpCenter}</span>
          </button>

          {token && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 text-[#102A43] text-xs font-semibold hover:bg-slate-50 min-h-[38px]"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{hr.admin.signOut}</span>
            </button>
          )}
        </div>

        {/* Unauthenticated Gate */}
        {!token ? (
          <div className="max-w-lg mx-auto bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#102A43] text-white flex items-center justify-center mb-4">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>

            {!authStatusLoaded ? (
              <div className="text-sm text-[#102A43]/70">...</div>
            ) : !isConfigured && !usingEnvPasscode ? (
              <form onSubmit={handleSetupPasscode} className="space-y-4">
                <div>
                  <h1 className="text-xl font-bold text-[#102A43]">{hr.admin.setupTitle}</h1>
                  <p className="mt-1.5 text-sm text-[#102A43]/75 leading-relaxed">
                    {hr.admin.setupSubtitle}
                  </p>
                </div>

                {authError && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/35 px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]"
                  >
                    {authError}
                  </div>
                )}

                <div>
                  <label htmlFor="admin-setup-pass" className="block text-xs font-bold text-[#102A43] mb-1">
                    {hr.admin.setupPasscodeLabel}
                  </label>
                  <input
                    id="admin-setup-pass"
                    type="password"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm min-h-[44px]"
                  />
                </div>

                <div>
                  <label htmlFor="admin-setup-confirm" className="block text-xs font-bold text-[#102A43] mb-1">
                    {hr.admin.setupConfirmLabel}
                  </label>
                  <input
                    id="admin-setup-confirm"
                    type="password"
                    value={confirmPasscodeInput}
                    onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm min-h-[44px]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#102A43] hover:bg-[#1E3A5F] text-white text-sm font-semibold min-h-[44px]"
                >
                  {hr.admin.setupButton}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <h1 className="text-xl font-bold text-[#102A43]">{hr.admin.loginTitle}</h1>
                  <p className="mt-1.5 text-sm text-[#102A43]/75 leading-relaxed">
                    {hr.admin.loginSubtitle}
                  </p>
                </div>

                {usingEnvPasscode && (
                  <p className="text-xs font-medium text-[#0D9488] bg-[#0D9488]/10 px-3 py-2 rounded-lg">
                    {hr.admin.envNotice}
                  </p>
                )}

                {authError && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/35 px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]"
                  >
                    {authError}
                  </div>
                )}

                <div>
                  <label htmlFor="admin-login-pass" className="block text-xs font-bold text-[#102A43] mb-1">
                    {hr.admin.loginPasscodeLabel}
                  </label>
                  <input
                    id="admin-login-pass"
                    type="password"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm min-h-[44px]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold min-h-[44px]"
                >
                  {hr.admin.loginButton}
                </button>
              </form>
            )}
          </div>
        ) : (
          /* Authenticated Admin Workspace */
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#0D9488]">{hr.admin.kicker}</p>
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#102A43]">
                    {hr.admin.title}
                  </h1>
                  <p className="mt-1 text-sm text-[#102A43]/75">{hr.admin.subtitle}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('reports')}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold min-h-[40px] ${
                      activeTab === 'reports'
                        ? 'bg-[#102A43] text-white'
                        : 'bg-[#F1F5F9] text-[#102A43] hover:bg-slate-200'
                    }`}
                  >
                    {hr.admin.tabReports} ({reports.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('resources')}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold min-h-[40px] ${
                      activeTab === 'resources'
                        ? 'bg-[#102A43] text-white'
                        : 'bg-[#F1F5F9] text-[#102A43] hover:bg-slate-200'
                    }`}
                  >
                    {hr.admin.tabResources}
                  </button>
                </div>
              </div>
            </div>

            {activeTab === 'reports' ? (
              <div className="space-y-5">
                {/* Filter Bar */}
                <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-end gap-4">
                  <div>
                    <label htmlFor="flt-cat" className="block text-xs font-bold text-[#102A43] mb-1">
                      {hr.admin.filterCategory}
                    </label>
                    <select
                      id="flt-cat"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value as 'all' | ReportCategory)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm min-h-[40px]"
                    >
                      <option value="all">{hr.admin.filterAll}</option>
                      {REPORT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {hr.categories[cat].label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="flt-urg" className="block text-xs font-bold text-[#102A43] mb-1">
                      {hr.admin.filterUrgency}
                    </label>
                    <select
                      id="flt-urg"
                      value={filterUrgency}
                      onChange={(e) => setFilterUrgency(e.target.value as 'all' | DangerLevel)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm min-h-[40px]"
                    >
                      <option value="all">{hr.admin.filterAll}</option>
                      <option value="yes">{hr.dangerOptions.yes.label}</option>
                      <option value="unsure">{hr.dangerOptions.unsure.label}</option>
                      <option value="no">{hr.dangerOptions.no.label}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="flt-date" className="block text-xs font-bold text-[#102A43] mb-1">
                      {hr.admin.filterDateFrom}
                    </label>
                    <input
                      id="flt-date"
                      type="date"
                      value={filterDateFrom}
                      onChange={(e) => setFilterDateFrom(e.target.value)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm min-h-[40px]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => token && fetchReports(token)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F1F5F9] hover:bg-slate-200 text-[#102A43] text-xs font-semibold min-h-[40px]"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingReports ? 'animate-spin' : ''}`} aria-hidden="true" />
                    <span>{hr.admin.refreshButton}</span>
                  </button>
                </div>

                {/* Reports Master-Detail Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-5 space-y-3">
                    {reports.length === 0 ? (
                      <div className="bg-white rounded-xl border border-slate-200 p-6 text-sm text-[#102A43]/70">
                        {hr.admin.emptyReports}
                      </div>
                    ) : (
                      reports.map((rep) => {
                        const isSelected = rep.reportId === selectedReportId;
                        const isUrgent = rep.immediateDanger === 'yes';
                        return (
                          <button
                            key={rep.reportId}
                            type="button"
                            onClick={() => setSelectedReportId(rep.reportId)}
                            className={`w-full text-left rounded-xl border p-4 transition-colors bg-white ${
                              isSelected
                                ? 'border-[#2563EB] ring-2 ring-[#2563EB]/20'
                                : 'border-slate-200 hover:border-[#2563EB]/50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-bold font-mono-tabular text-[#102A43]">
                                {rep.reportId}
                              </span>
                              <span
                                className={`font-semibold ${
                                  isUrgent ? 'text-[#DC2626]' : 'text-[#0D9488]'
                                }`}
                              >
                                {isUrgent ? '⚠ ' : ''}
                                {hr.statuses[rep.status].label}
                              </span>
                            </div>
                            <div className="mt-1.5 text-sm font-bold text-[#102A43]">
                              {hr.categories[rep.category].label}
                            </div>
                            <div className="mt-1 text-xs text-[#102A43]/65 flex items-center justify-between gap-2">
                              <span>{formatDate(rep.submittedAt)}</span>
                              {rep.isAnonymous && <span>{hr.admin.anonymousTag}</span>}
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>

                  <div className="lg:col-span-7">
                    {!selectedReport ? (
                      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-[#102A43]/70">
                        <Shield className="w-8 h-8 text-[#2563EB]/40 mx-auto mb-2" aria-hidden="true" />
                        <p>{hr.admin.selectReportHint}</p>
                      </div>
                    ) : (
                      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
                          <div>
                            <div className="text-xs font-mono-tabular text-[#102A43]/60">
                              {selectedReport.reportId} · {formatDate(selectedReport.submittedAt)}
                            </div>
                            <h2 className="mt-1 text-xl font-bold text-[#102A43]">
                              {hr.categories[selectedReport.category].label}
                            </h2>
                            <div className="mt-1 text-xs font-semibold text-[#2563EB]">
                              {hr.reportTypes[selectedReport.reportType].label}
                            </div>
                          </div>

                          {selectedReport.immediateDanger === 'yes' && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DC2626] bg-[#DC2626]/10 px-3 py-1.5 rounded-lg">
                              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{hr.dangerOptions.yes.label}</span>
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#102A43]/60 mb-1.5">
                            {hr.admin.descriptionTitle}
                          </h3>
                          <p className="text-sm text-[#102A43] leading-relaxed bg-[#F1F5F9]/70 rounded-xl p-4 whitespace-pre-wrap">
                            {selectedReport.description}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                          <div className="rounded-lg border border-slate-200 p-3">
                            <span className="text-[#102A43]/60">{hr.admin.locationLabel} </span>
                            <span className="font-semibold text-[#102A43]">
                              {selectedReport.generalLocation || '—'}
                            </span>
                          </div>
                          <div className="rounded-lg border border-slate-200 p-3">
                            <span className="text-[#102A43]/60">{hr.admin.contactLabel} </span>
                            <span className="font-semibold text-[#102A43]">
                              {selectedReport.isAnonymous
                                ? hr.admin.anonymousTag
                                : selectedReport.contactInfo || hr.channels[selectedReport.preferredChannel]}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-4 pt-2">
                          <div>
                            <label htmlFor="adm-status" className="block text-xs font-bold text-[#102A43] mb-1">
                              {hr.admin.statusSelectLabel}
                            </label>
                            <select
                              id="adm-status"
                              value={draftStatus}
                              onChange={(e) => setDraftStatus(e.target.value as ReportStatus)}
                              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm min-h-[44px]"
                            >
                              {REPORT_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {hr.statuses[st].label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label htmlFor="adm-public-note" className="block text-xs font-bold text-[#102A43] mb-1">
                              {hr.admin.publicNoteLabel}
                            </label>
                            <textarea
                              id="adm-public-note"
                              rows={3}
                              value={draftPublicNote}
                              onChange={(e) => setDraftPublicNote(e.target.value)}
                              placeholder={hr.admin.publicNotePlaceholder}
                              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                            />
                          </div>

                          <div>
                            <label htmlFor="adm-internal-note" className="block text-xs font-bold text-[#102A43] mb-1">
                              {hr.admin.internalNoteLabel}
                            </label>
                            <textarea
                              id="adm-internal-note"
                              rows={2}
                              value={draftInternalNote}
                              onChange={(e) => setDraftInternalNote(e.target.value)}
                              placeholder={hr.admin.internalNotePlaceholder}
                              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                            />
                          </div>
                        </div>

                        {saveFeedback && (
                          <div className="text-xs font-semibold text-[#0D9488] flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>{saveFeedback}</span>
                          </div>
                        )}

                        <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            disabled={savingReport}
                            onClick={handleSaveReportChanges}
                            className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold min-h-[42px]"
                          >
                            {savingReport ? hr.admin.savingChanges : hr.admin.saveChanges}
                          </button>

                          {confirmDeleteId === selectedReport.reportId ? (
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-[#B91C1C]">
                                {hr.admin.confirmDeleteReport}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleDeleteReport(selectedReport.reportId)}
                                className="px-3 py-1.5 rounded-lg bg-[#DC2626] text-white text-xs font-semibold"
                              >
                                {hr.tracking.confirmActionYes}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-3 py-1.5 rounded-lg bg-[#F1F5F9] text-[#102A43] text-xs font-semibold"
                              >
                                {hr.tracking.confirmActionCancel}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(selectedReport.reportId)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#DC2626]/30 text-[#B91C1C] hover:bg-[#DC2626] hover:text-white text-xs font-semibold min-h-[40px] transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{hr.admin.deleteReport}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* Verified Support Resource Manager Tab */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={handleAddResource}
                  className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 space-y-4"
                >
                  <h2 className="text-lg font-bold text-[#102A43]">
                    {hr.admin.addResourceTitle}
                  </h2>

                  {resError && (
                    <div className="rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/35 px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]">
                      {resError}
                    </div>
                  )}

                  <div>
                    <label htmlFor="res-cat" className="block text-xs font-bold text-[#102A43] mb-1">
                      {hr.admin.resCategoryLabel}
                    </label>
                    <select
                      id="res-cat"
                      value={resCategory}
                      onChange={(e) => setResCategory(e.target.value as SupportService['category'])}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm min-h-[42px]"
                    >
                      {(
                        [
                          'emergency',
                          'women_children',
                          'legal_aid',
                          'cyber_narcotics',
                          'governance',
                          'mental_health',
                        ] as SupportService['category'][]
                      ).map((c) => (
                        <option key={c} value={c}>
                          {hr.directory.categoryLabels[c]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="res-name-bn" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resNameBn} *
                      </label>
                      <input
                        id="res-name-bn"
                        type="text"
                        required
                        value={resNameBn}
                        onChange={(e) => setResNameBn(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm min-h-[40px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-name-en" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resNameEn} *
                      </label>
                      <input
                        id="res-name-en"
                        type="text"
                        required
                        value={resNameEn}
                        onChange={(e) => setResNameEn(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm min-h-[40px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="res-desc-bn" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resDescBn} *
                      </label>
                      <textarea
                        id="res-desc-bn"
                        rows={2}
                        required
                        value={resDescBn}
                        onChange={(e) => setResDescBn(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-desc-en" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resDescEn} *
                      </label>
                      <textarea
                        id="res-desc-en"
                        rows={2}
                        required
                        value={resDescEn}
                        onChange={(e) => setResDescEn(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="res-phone" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resPhone}
                      </label>
                      <input
                        id="res-phone"
                        type="text"
                        value={resPhone}
                        onChange={(e) => setResPhone(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm min-h-[40px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-web" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resWebsite} *
                      </label>
                      <input
                        id="res-web"
                        type="url"
                        required
                        value={resWebsite}
                        onChange={(e) => setResWebsite(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm min-h-[40px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="res-hrs-bn" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resHoursBn}
                      </label>
                      <input
                        id="res-hrs-bn"
                        type="text"
                        value={resHoursBn}
                        onChange={(e) => setResHoursBn(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm min-h-[40px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-hrs-en" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resHoursEn}
                      </label>
                      <input
                        id="res-hrs-en"
                        type="text"
                        value={resHoursEn}
                        onChange={(e) => setResHoursEn(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm min-h-[40px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="res-op-bn" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resOperatorBn}
                      </label>
                      <input
                        id="res-op-bn"
                        type="text"
                        value={resOperatorBn}
                        onChange={(e) => setResOperatorBn(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm min-h-[40px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="res-op-en" className="block text-xs font-bold text-[#102A43] mb-1">
                        {hr.admin.resOperatorEn}
                      </label>
                      <input
                        id="res-op-en"
                        type="text"
                        value={resOperatorEn}
                        onChange={(e) => setResOperatorEn(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm min-h-[40px]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={resSubmitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold min-h-[42px]"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>{hr.admin.addResourceButton}</span>
                  </button>
                </form>

                <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#102A43]">
                    {hr.admin.customResourcesTitle}
                  </h2>

                  {customResources.length === 0 ? (
                    <p className="text-sm text-[#102A43]/65">{hr.admin.noCustomResources}</p>
                  ) : (
                    <div className="space-y-3">
                      {customResources.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 p-4 flex items-start justify-between gap-3"
                        >
                          <div>
                            <div className="text-xs font-semibold text-[#0D9488]">
                              {hr.directory.categoryLabels[item.category]}
                            </div>
                            <div className="text-sm font-bold text-[#102A43] mt-0.5">
                              {item.name[language]}
                            </div>
                            <p className="text-xs text-[#102A43]/75 mt-1">
                              {item.description[language]}
                            </p>
                            <div className="mt-1.5 text-xs text-[#2563EB] font-mono-tabular">
                              {item.phone ? `${item.phone} · ` : ''}
                              {item.website}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveResource(item.id)}
                            className="px-3 py-1.5 rounded-lg border border-[#DC2626]/30 text-[#B91C1C] hover:bg-[#DC2626] hover:text-white text-xs font-semibold shrink-0"
                          >
                            {hr.admin.removeResource}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
