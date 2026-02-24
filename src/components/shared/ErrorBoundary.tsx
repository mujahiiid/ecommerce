import React from 'react';
import { ErrorBoundary as ReactErrorBoundary, FallbackProps } from 'react-error-boundary';

type ErrorFallbackProps = FallbackProps;

function ErrorFallback({ error, resetErrorBoundary }: ErrorFallbackProps) {
  const handleGoHome = () => {
    window.location.href = '/';
  };

  const hasError = Boolean(error);
  const errorMessage = error instanceof Error ? error.message : String(error ?? 'Unknown error');

  return (
    <main className="min-h-screen bg-[var(--app-bg)] flex items-center justify-center px-4">
      <section className="max-w-md w-full bg-[var(--app-surface)] border border-[var(--app-border)] rounded-2xl shadow-lg p-8 text-center" aria-live="assertive">
        <p className="text-6xl mb-4" aria-hidden="true">⚠️</p>

        <h2 className="text-2xl font-bold text-[var(--app-text)] mb-4">
          Something went wrong
        </h2>

        <p className="text-[var(--app-muted)] mb-6">
          We're sorry, but something unexpected happened. Please try again.
        </p>

        {hasError && (
          <details className="mb-6 text-left">
            <summary className="cursor-pointer text-sm text-[var(--app-muted)] mb-2">
              Error details
            </summary>

            <pre className="text-xs bg-[var(--app-surface-2)] p-3 rounded overflow-auto max-h-32">
              {errorMessage}
            </pre>
          </details>
        )}

        <footer className="flex gap-3 justify-center">
          <button
            onClick={resetErrorBoundary}
            className="bg-[var(--app-primary)] text-white px-6 py-2 rounded-xl font-semibold hover:bg-[var(--app-primary-700)] transition"
          >
            Try Again
          </button>

          <button
            onClick={handleGoHome}
            className="bg-[var(--app-surface-2)] text-[var(--app-text)] px-6 py-2 rounded-xl font-semibold hover:bg-[var(--app-surface)] transition border border-[var(--app-border)]"
          >
            Go Home
          </button>
        </footer>
      </section>
    </main>
  );
}

// Error Boundary Wrapper Component
interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export const ErrorBoundary = ({ children }: ErrorBoundaryProps) => {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, errorInfo) => {
        console.error('Error caught by boundary:', error, errorInfo);
      }}
      onReset={() => {
        window.location.reload();
      }}
    >
      {children}
    </ReactErrorBoundary>
  );
};