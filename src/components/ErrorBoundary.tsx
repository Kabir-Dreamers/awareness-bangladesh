import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected application error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Awareness Bangladesh runtime error:', error, info.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.hash = '#/';
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-[#F1F5F9] text-[#102A43] flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm text-center">
          <div
            aria-hidden="true"
            className="w-12 h-12 rounded-xl bg-[#102A43] text-white flex items-center justify-center mx-auto mb-4"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <circle cx="12" cy="11" r="3" fill="#0D9488" stroke="none" />
            </svg>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-[#102A43]">
            একটি অপ্রত্যাশিত ত্রুটি ঘটেছে
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#2563EB]">
            Something went wrong while loading this page
          </p>

          <p className="mt-3 text-sm text-[#102A43]/75 leading-relaxed">
            অনুগ্রহ করে পৃষ্ঠাটি পুনরায় লোড করুন অথবা হোমপেজে ফিরে যান। জরুরি সহায়তার জন্য
            বাংলাদেশের সরকারি হেল্পলাইন ৯৯৯, ১০৯ বা ১০৯৮ নম্বরে কল করুন।
          </p>
          <p className="mt-1.5 text-xs text-[#102A43]/65 leading-relaxed">
            Please reload the page or return to the homepage. For emergency assistance in
            Bangladesh, dial 999, 109, or 1098 directly.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors min-h-[42px]"
            >
              পুনরায় লোড করুন / Reload
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="px-5 py-2.5 rounded-xl bg-[#F1F5F9] hover:bg-slate-200 text-[#102A43] text-sm font-semibold transition-colors min-h-[42px]"
            >
              হোমপেজ / Home
            </button>
          </div>

          {this.state.errorMessage && (
            <details className="mt-6 text-left rounded-lg bg-[#F1F5F9] border border-slate-200 p-3 text-xs text-[#102A43]/75">
              <summary className="cursor-pointer font-semibold text-[#102A43]">
                Technical details
              </summary>
              <p className="mt-2 font-mono break-words">{this.state.errorMessage}</p>
            </details>
          )}
        </div>
      </div>
    );
  }
}
