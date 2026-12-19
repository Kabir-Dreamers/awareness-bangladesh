import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FileSearch,
  Lock,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { HELP_REPORT_TRANSLATIONS } from '../i18n/helpReportTranslations';
import { safeFetchJson } from '../utils/api';
import type {
  AppRoute,
  Language,
  ReportStatus,
  ReportStatusResult,
} from '../types';

interface ReportTrackingPageProps {
  language: Language;
  onNavigate: (route: AppRoute) => void;
}

const STATUS_ORDER: ReportStatus[] = [
  'submitted',
  'under_review',
  'support_provided',
  'referred_verified',
  'closed',
];

export function ReportTrackingPage({ language, onNavigate }: ReportTrackingPageProps) {
  const hr = HELP_REPORT_TRANSLATIONS[language];

  const [reportId, setReportId] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReportStatusResult | null>(null);

  const [pendingEraseMode, setPendingEraseMode] = useState<'erase_contact' | 'delete_report' | null>(null);
  const [erasing, setErasing] = useState(false);
  const [eraseNotice, setEraseNotice] = useState<string | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setEraseNotice(null);
    setPendingEraseMode(null);

    const trimmedId = reportId.trim().toUpperCase();
    const trimmedCode = verificationCode.trim().toUpperCase();
    if (!trimmedId || !trimmedCode) {
      setError(
        language === 'bn'
          ? 'রিপোর্ট আইডি এবং যাচাইকরণ কোড উভয়ই লিখুন।'
          : 'Please enter both Report ID and Verification Code.'
      );
      return;
    }

    setLoading(true);
    const res = await safeFetchJson<{
      ok?: boolean;
      report?: ReportStatusResult;
      error?: string;
    }>(
      '/api/reports/status',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportId: trimmedId,
          verificationCode: trimmedCode,
          language,
        }),
      },
      language
    );
    if (!res.ok || !res.data?.ok || !res.data.report) {
      setResult(null);
      setError(
        res.errorMessage ||
          res.data?.error ||
          (language === 'bn'
            ? 'সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে।'
            : 'Unable to reach server right now.')
      );
      setLoading(false);
      return;
    }
    setResult(res.data.report);
    setLoading(false);
  };

  const handleConfirmErase = async () => {
    if (!result || !pendingEraseMode) return;
    setErasing(true);
    setError(null);
    const res = await safeFetchJson<{ ok?: boolean; error?: string }>(
      '/api/reports/erase',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportId: result.reportId,
          verificationCode: verificationCode.trim().toUpperCase(),
          mode: pendingEraseMode,
          language,
        }),
      },
      language
    );
    if (!res.ok || !res.data?.ok) {
      setError(
        res.errorMessage ||
          res.data?.error ||
          (language === 'bn'
            ? 'তথ্য মুছে ফেলতে সমস্যা হয়েছে।'
            : 'Unable to complete deletion right now.')
      );
      setErasing(false);
      return;
    }

    if (pendingEraseMode === 'delete_report') {
      setResult(null);
      setReportId('');
      setVerificationCode('');
      setEraseNotice(hr.tracking.deletedReportSuccess);
    } else {
      setResult({
        ...result,
        hasContactData: false,
        updatedAt: new Date().toISOString(),
      });
      setEraseNotice(hr.tracking.erasedContactSuccess);
    }
    setPendingEraseMode(null);
    setErasing(false);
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

  const activeStatusIndex = result ? STATUS_ORDER.indexOf(result.status) : -1;

  return (
    <section className="py-12 lg:py-16 bg-[#F1F5F9]/50 min-h-[75vh]">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'help-report' })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline mb-6 min-h-[36px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{hr.tracking.backToHelpCenter}</span>
        </button>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-1.5">
            {hr.tracking.kicker}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight">
            {hr.tracking.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#102A43]/75 leading-relaxed">
            {hr.tracking.subtitle}
          </p>

          <form onSubmit={handleLookup} className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-5">
              <label
                htmlFor="track-report-id"
                className="block text-xs font-bold text-[#102A43] mb-1.5"
              >
                {hr.tracking.reportIdLabel}
              </label>
              <input
                id="track-report-id"
                type="text"
                value={reportId}
                onChange={(e) => setReportId(e.target.value)}
                placeholder={hr.tracking.reportIdPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono-tabular text-[#102A43] min-h-[44px]"
              />
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="track-verification-code"
                className="block text-xs font-bold text-[#102A43] mb-1.5"
              >
                {hr.tracking.codeLabel}
              </label>
              <input
                id="track-verification-code"
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder={hr.tracking.codePlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono-tabular text-[#102A43] min-h-[44px]"
              />
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold min-h-[44px]"
              >
                <FileSearch className="w-4 h-4" aria-hidden="true" />
                <span>{loading ? hr.tracking.checkingButton : hr.tracking.checkButton}</span>
              </button>
            </div>
          </form>

          <p className="mt-3 text-xs text-[#102A43]/65 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
            <span>{hr.tracking.privacyReminder}</span>
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/35 px-4 py-3 text-sm font-medium text-[#B91C1C] flex items-start gap-2.5"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {eraseNotice && (
            <div
              role="status"
              className="mt-5 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/35 px-4 py-3 text-sm font-medium text-[#0F766E] flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{eraseNotice}</span>
            </div>
          )}

          {result && (
            <div className="mt-8 pt-7 border-t border-slate-200 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-[#102A43]/60">
                    {hr.tracking.resultTitle}
                  </span>
                  <h2 className="text-xl font-bold font-mono-tabular text-[#102A43]">
                    {result.reportId}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D9488]">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{hr.statuses[result.status].label}</span>
                </span>
              </div>

              {/* Status Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {STATUS_ORDER.map((statusKey, idx) => {
                  const reached = idx <= activeStatusIndex;
                  const current = statusKey === result.status;
                  return (
                    <div
                      key={statusKey}
                      className={`rounded-xl border p-3 ${
                        current
                          ? 'border-[#2563EB] bg-[#2563EB]/[0.06]'
                          : reached
                          ? 'border-[#0D9488]/40 bg-[#0D9488]/[0.04]'
                          : 'border-slate-200 bg-[#F1F5F9]/50 opacity-65'
                      }`}
                    >
                      <div className="text-[11px] font-bold font-mono-tabular text-[#102A43]/60">
                        0{idx + 1}
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-[#102A43]">
                        {hr.statuses[statusKey].label}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-sm text-[#102A43]/80 bg-[#F1F5F9] rounded-xl p-4">
                {hr.statuses[result.status].desc}
              </p>

              {/* Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-slate-200 p-3.5">
                  <span className="text-xs text-[#102A43]/60">{hr.tracking.typeLabel} </span>
                  <span className="font-semibold text-[#102A43]">
                    {hr.reportTypes[result.reportType].label}
                  </span>
                </div>
                <div className="rounded-xl border border-slate-200 p-3.5">
                  <span className="text-xs text-[#102A43]/60">{hr.tracking.categoryLabel} </span>
                  <span className="font-semibold text-[#102A43]">
                    {hr.categories[result.category].label}
                  </span>
                </div>
                <div className="rounded-xl border border-slate-200 p-3.5">
                  <span className="text-xs text-[#102A43]/60">{hr.tracking.submittedLabel} </span>
                  <span className="font-semibold text-[#102A43]">
                    {formatDate(result.submittedAt)}
                  </span>
                </div>
                <div className="rounded-xl border border-slate-200 p-3.5">
                  <span className="text-xs text-[#102A43]/60">{hr.tracking.updatedLabel} </span>
                  <span className="font-semibold text-[#102A43]">
                    {formatDate(result.updatedAt)}
                  </span>
                </div>
              </div>

              {/* Public Guidance Note */}
              <div className="rounded-xl border border-[#2563EB]/25 bg-[#2563EB]/[0.03] p-5">
                <h3 className="text-sm font-bold text-[#102A43]">{hr.tracking.guidanceTitle}</h3>
                <p className="mt-2 text-sm text-[#102A43]/85 leading-relaxed">
                  {result.publicGuidanceNote || hr.tracking.noGuidanceNote}
                </p>
              </div>

              {/* Personal Data Erasure & Deletion */}
              <div className="rounded-xl border border-slate-200 p-5 bg-[#F1F5F9]/40">
                <h3 className="text-sm font-bold text-[#102A43]">{hr.tracking.erasureTitle}</h3>
                <p className="mt-1 text-xs sm:text-sm text-[#102A43]/75 leading-relaxed">
                  {hr.tracking.erasureDesc}
                </p>

                {pendingEraseMode ? (
                  <div className="mt-4 rounded-xl bg-white border border-[#DC2626]/40 p-4">
                    <p className="text-sm font-semibold text-[#102A43]">
                      {pendingEraseMode === 'delete_report'
                        ? hr.tracking.confirmDeleteReport
                        : hr.tracking.confirmEraseContact}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        disabled={erasing}
                        onClick={handleConfirmErase}
                        className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold min-h-[38px]"
                      >
                        {hr.tracking.confirmActionYes}
                      </button>
                      <button
                        type="button"
                        disabled={erasing}
                        onClick={() => setPendingEraseMode(null)}
                        className="px-4 py-2 rounded-lg bg-[#F1F5F9] hover:bg-slate-200 text-[#102A43] text-xs font-semibold min-h-[38px]"
                      >
                        {hr.tracking.confirmActionCancel}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {result.hasContactData && (
                      <button
                        type="button"
                        onClick={() => setPendingEraseMode('erase_contact')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-[#102A43] hover:bg-slate-50 text-xs font-semibold min-h-[40px]"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                        <span>{hr.tracking.eraseContactButton}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setPendingEraseMode('delete_report')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/30 text-[#B91C1C] hover:bg-[#DC2626] hover:text-white text-xs font-semibold min-h-[40px] transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{hr.tracking.deleteReportButton}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
