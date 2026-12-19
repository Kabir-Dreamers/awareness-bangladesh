import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import type { Language } from '../types';
import type { Translations } from '../i18n/translations';

interface QuizSectionProps {
  language: Language;
  t: Translations;
}

export function QuizSection({ language, t }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];
  const total = QUIZ_QUESTIONS.length;
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < total) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const progressPct = isFinished
    ? 100
    : ((currentIndex + (hasAnswered ? 1 : 0)) / total) * 100;

  return (
    <section id="awareness-quiz" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-wide text-[#0D9488] mb-2">
            {t.quizSection.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A43] tracking-tight text-balance">
            {t.quizSection.heading}
          </h2>
          <p className="mt-3 text-base text-[#102A43]/75 leading-relaxed">
            {t.quizSection.subheading}
          </p>
        </div>

        {/* Quiz Card */}
        <div className="mt-10 bg-[#F1F5F9]/60 border border-slate-200 rounded-2xl p-6 sm:p-8">
          {/* Progress Header */}
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#102A43] mb-3">
            <span className="tabular-nums">
              {t.quizSection.questionProgress
                .replace('{current}', String(isFinished ? total : currentIndex + 1))
                .replace('{total}', String(total))}
            </span>
            <span className="font-mono-tabular text-[#2563EB]">
              {t.quizSection.scoreLabel} {score}/{total}
            </span>
          </div>
          <div className="w-full h-2 bg-white border border-slate-200 rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-[#0D9488] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {!isFinished ? (
            <div>
              <p className="text-xs font-semibold text-[#0D9488] mb-1.5">
                {currentQ.topic[language]}
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-[#102A43] leading-snug">
                {currentQ.question[language]}
              </h3>

              {/* Options */}
              <div className="mt-5 space-y-3">
                {currentQ.options[language].map((optionText, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQ.correctIndex;

                  let stateStyle =
                    'bg-white border-slate-300 text-[#102A43] hover:border-[#2563EB] hover:bg-slate-50';
                  if (hasAnswered) {
                    if (isThisCorrect) {
                      stateStyle =
                        'bg-[#0D9488]/10 border-[#0D9488] text-[#102A43] font-semibold';
                    } else if (isThisSelected && !isThisCorrect) {
                      stateStyle =
                        'bg-[#DC2626]/10 border-[#DC2626] text-[#102A43]';
                    } else {
                      stateStyle = 'bg-white/60 border-slate-200 text-[#102A43]/55';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-[15px] transition-colors flex items-center justify-between gap-3 min-h-[48px] ${stateStyle}`}
                    >
                      <span className="flex items-start gap-3">
                        <span className="font-mono-tabular text-xs font-bold text-[#102A43]/60 mt-0.5">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{optionText}</span>
                      </span>

                      {hasAnswered && isThisCorrect && (
                        <CheckCircle2
                          className="w-5 h-5 text-[#0D9488] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {hasAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle
                          className="w-5 h-5 text-[#DC2626] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next Button */}
              {hasAnswered && (
                <div className="mt-6 p-5 rounded-xl bg-white border border-slate-200">
                  <div className="flex items-center gap-2 mb-2">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-[#0D9488]" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
                    )}
                    <span
                      className={`text-sm font-bold ${
                        isCorrect ? 'text-[#0D9488]' : 'text-[#DC2626]'
                      }`}
                    >
                      {isCorrect
                        ? t.quizSection.correctFeedback
                        : t.quizSection.incorrectFeedback}
                    </span>
                  </div>
                  <p className="text-sm text-[#102A43]/85 leading-relaxed">
                    {currentQ.explanation[language]}
                  </p>
                  {currentQ.referenceLaw && (
                    <p className="mt-2 text-xs font-semibold text-[#2563EB]">
                      {currentQ.referenceLaw[language]}
                    </p>
                  )}

                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors min-h-[42px]"
                    >
                      {currentIndex + 1 < total
                        ? t.quizSection.nextQuestion
                        : t.quizSection.finishQuiz}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Final Result Screen */
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-2xl bg-[#0D9488]/15 text-[#0D9488] flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-[#102A43]">
                {t.quizSection.resultHeading}
              </h3>
              <p className="mt-2 text-lg font-semibold text-[#2563EB] tabular-nums">
                {t.quizSection.resultSummary
                  .replace('{score}', String(score))
                  .replace('{total}', String(total))}
              </p>

              <p className="mt-4 text-sm text-[#102A43]/75 max-w-lg mx-auto leading-relaxed">
                {score >= 8
                  ? language === 'bn'
                    ? 'অভিনন্দন! বাংলাদেশের সামাজিক সমস্যা, আইন ও জরুরি সহায়তা সম্পর্কে আপনার সচেতনতা প্রশংসনীয়। অন্যদেরও সচেতন করতে এই তথ্যগুলো শেয়ার করুন।'
                    : 'Excellent work! You have strong awareness of Bangladeshi civic rights, laws, and emergency helplines. Share this knowledge within your community.'
                  : language === 'bn'
                  ? 'ভালো প্রচেষ্টা! আইন ও সামাজিক সমস্যার বিস্তারিত পাতাগুলো পড়ে আপনার জ্ঞান আরও সমৃদ্ধ করতে পারেন।'
                  : 'Good effort! Exploring the Laws & Social Problems guides will further strengthen your legal and civic awareness.'}
              </p>

              <button
                type="button"
                onClick={handleRestart}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102A43] text-white text-sm font-semibold hover:bg-[#102A43]/90 transition-colors min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.quizSection.restartQuiz}</span>
              </button>
            </div>
          )}

          <p className="mt-6 pt-4 border-t border-slate-200 text-xs text-[#102A43]/60 text-center">
            {t.quizSection.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
