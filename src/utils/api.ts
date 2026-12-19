import type { Language } from '../types';

export interface SafeJsonResult<T> {
  ok: boolean;
  status: number;
  isStaticHost: boolean;
  data: T | null;
  errorMessage?: string;
}

export function getStaticHostApiError(language: Language): string {
  return language === 'bn'
    ? 'এই স্ট্যাটিক হোস্টিংয়ে (যেমন GitHub Pages) ব্যাকএন্ড সার্ভার সক্রিয় নেই। জরুরি সহায়তার জন্য ৯৯৯, ১০৯, ১০৯৮ বা ১৬৪৩০ নম্বরে সরাসরি যোগাযোগ করুন।'
    : 'The backend server is not active on this static host (e.g. GitHub Pages). For help or reporting, please contact verified services such as 999, 109, 1098, or 16430 directly.';
}

export async function safeFetchJson<T = Record<string, unknown>>(
  url: string,
  options?: RequestInit,
  language: Language = 'bn'
): Promise<SafeJsonResult<T>> {
  try {
    const response = await fetch(url, options);
    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    if (!isJson) {
      const isStaticHost = response.status === 404 || response.status === 405 || response.status === 200;
      return {
        ok: false,
        status: response.status,
        isStaticHost,
        data: null,
        errorMessage: isStaticHost ? getStaticHostApiError(language) : undefined,
      };
    }

    const data = (await response.json()) as T;
    return {
      ok: response.ok,
      status: response.status,
      isStaticHost: false,
      data,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      isStaticHost: false,
      data: null,
    };
  }
}
