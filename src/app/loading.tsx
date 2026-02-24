export default function Loading() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-sm border border-[var(--app-border)] bg-[var(--app-surface)] p-6">
        <div className="mb-4 h-4 w-1/3 animate-pulse rounded bg-[var(--app-surface-2)]" />
        <div className="space-y-3">
          <div className="h-3 w-full animate-pulse rounded bg-[var(--app-surface-2)]" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-[var(--app-surface-2)]" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-[var(--app-surface-2)]" />
        </div>
        <p className="mt-5 text-sm text-[var(--app-muted)]">Loading page...</p>
      </div>
    </section>
  );
}
