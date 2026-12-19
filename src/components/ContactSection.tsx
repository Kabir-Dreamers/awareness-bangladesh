import { useState } from 'react';
import { CheckCircle2, Mail, Send, ShieldAlert } from 'lucide-react';
import { safeFetchJson } from '../utils/api';
import type { Language } from '../types';
import type { Translations } from '../i18n/translations';

interface ContactSectionProps {
  language: Language;
  t: Translations;
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection({ language, t }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullName.trim().length < 2) {
      nextErrors.fullName = t.contactSection.validation.nameRequired;
    }
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = t.contactSection.validation.emailInvalid;
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = t.contactSection.validation.subjectRequired;
    }
    if (message.trim().length < 10) {
      nextErrors.message = t.contactSection.validation.messageMin;
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const result = await safeFetchJson<{
      ok?: boolean;
      referenceId?: string;
      error?: string;
    }>(
      '/api/contact',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          language,
        }),
      },
      language
    );

    if (!result.ok || !result.data?.ok) {
      setServerError(
        result.errorMessage || result.data?.error || t.contactSection.errorGeneric
      );
    } else {
      setSuccessRef(result.data.referenceId || 'CONFIRMED');
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-[#F1F5F9]/70 border-b border-slate-200">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
            {t.contactSection.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A43] tracking-tight text-balance">
            {t.contactSection.heading}
          </h2>
          <p className="mt-3 text-base text-[#102A43]/75 leading-relaxed">
            {t.contactSection.subheading}
          </p>
        </div>

        <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          {successRef ? (
            <div className="py-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[#0D9488]/15 text-[#0D9488] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[#102A43]">
                {t.contactSection.successTitle}
              </h3>
              <p className="mt-2 text-sm text-[#102A43]/75 max-w-md mx-auto">
                {t.contactSection.successDesc}
              </p>
              <p className="mt-3 text-xs font-mono-tabular font-semibold text-[#2563EB]">
                {t.contactSection.referenceLabel} {successRef}
              </p>
              <button
                type="button"
                onClick={() => setSuccessRef(null)}
                className="mt-6 px-5 py-2.5 rounded-lg bg-[#102A43] text-white text-sm font-semibold hover:bg-[#102A43]/90 transition-colors min-h-[42px]"
              >
                {t.contactSection.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {serverError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#DC2626]/10 border border-[#DC2626]/30 text-sm text-[#B91C1C] flex items-start gap-2.5"
                >
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{serverError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    {t.contactSection.fullNameLabel} <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.contactSection.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#2563EB] min-h-[44px]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#DC2626] font-medium">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    {t.contactSection.emailLabel} <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contactSection.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#2563EB] min-h-[44px]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#DC2626] font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-semibold text-[#102A43] mb-1.5"
                >
                  {t.contactSection.subjectLabel} <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.contactSection.subjectPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#2563EB] min-h-[44px]"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-[#DC2626] font-medium">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#102A43] mb-1.5"
                >
                  {t.contactSection.messageLabel} <span className="text-[#DC2626]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contactSection.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#DC2626] font-medium">
                    {errors.message}
                  </p>
                )}
              </div>

              <p className="text-xs text-[#102A43]/65 leading-relaxed">
                {t.contactSection.privacyNote}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="inline-flex items-center gap-2 text-xs text-[#102A43]/70">
                  <Mail className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  <span>{t.footer.contactEmail}</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors min-h-[44px]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isSubmitting
                      ? t.contactSection.submittingButton
                      : t.contactSection.submitButton}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
