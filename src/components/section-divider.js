export function HatchDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-7 w-full shrink-0 border-y border-[var(--border)] bg-hatch"
    />
  );
}

export function SectionHeader({
  index,
  title,
  subtitle,
  action,
  showHatch = true,
}) {
  return (
    <>
      {showHatch ? <HatchDivider /> : null}
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-3 border-b border-[var(--border)] px-5 py-4 sm:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-medium text-[var(--accent)]">
              {index}
            </span>
            <span className="h-px w-4 bg-[var(--accent)]/55" />
            <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)] sm:text-xl">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="mt-1 text-sm text-[var(--fg-muted)]">{subtitle}</p>
          ) : null}
        </div>
        {action ? <div>{action}</div> : null}
      </div>
    </>
  );
}
