import React, { Component, ErrorInfo, ReactNode } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  failed: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {}

  render() {
    if (!this.state.failed) return this.props.children;
    const digits = (SITE_CONFIG.whatsapp?.number ?? '').replace(/\D/g, '');
    const whatsappHref = digits ? `https://wa.me/${digits}` : undefined;
    return (
      <section className="mx-auto my-8 w-full max-w-xl rounded-3xl bg-[var(--cream-card)] p-6 text-center shadow-[var(--shadow-literal-5)] sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-[var(--espresso)]">Something went wrong.</h2>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="min-h-11 rounded-xl bg-[var(--golden)] px-5 py-3 font-bold text-[var(--espresso)]"
          >
            Reload page
          </button>
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 rounded-xl border border-[var(--cream-border)] px-5 py-3 font-bold text-[var(--espresso)]"
            >
              Order on WhatsApp
            </a>
          )}
        </div>
      </section>
    );
  }
}
