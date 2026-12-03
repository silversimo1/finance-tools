import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';

export function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
      <p className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
        404 · Page Not Found
      </p>
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        We couldn&apos;t find that calculator or guide.
      </h1>
      <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto">
        The link may have moved or been mistyped. Explore our core financial calculators or browse all 100 scenario tools below.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 dark:bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:hover:bg-emerald-500 transition-colors"
        >
          <span>Back to Home</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span>Browse All 100 Tools</span>
        </Link>
      </div>
    </div>
  );
}
