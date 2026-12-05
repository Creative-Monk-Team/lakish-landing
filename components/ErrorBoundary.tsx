'use client';

import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export default class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readableMessage = error.message || 'An unexpected error occurred.';
    try {
      const parsed = JSON.parse(readableMessage) as {
        error?: string;
        operationType?: string;
        path?: string;
      };
      if (parsed && typeof parsed.error === 'string') {
        readableMessage = `${parsed.error} (${parsed.operationType || 'operation'} on ${parsed.path || 'database'})`;
      }
    } catch {
      // Non-JSON error message; display as-is
    }
    return { hasError: true, message: readableMessage };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info.componentStack);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="mx-auto my-12 max-w-xl rounded-[4px] border border-[#B91C1C]/40 bg-[#FEF2F2] p-8 text-[#0F172A]"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-[#B91C1C]" aria-hidden="true" />
            <div>
              <h2 className="text-[20px] font-extrabold text-[#10245C]">
                Something went wrong while connecting to the database
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#334155] break-words">
                {this.state.message}
              </p>
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  window.location.reload();
                }}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-[#10245C] px-5 py-2.5 text-[14px] font-extrabold text-white hover:bg-[#19479B] transition-colors"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Reload page</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
