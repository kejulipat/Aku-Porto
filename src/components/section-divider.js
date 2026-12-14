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
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-3 border-b border-[var(--border)] px-5 py-5 sm:px-8 sm:py-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
              {index}
            </span>
            <h2 className="text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl lg:text-[26px]">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="mt-1.5 text-sm text-[var(--fg-muted)] sm:text-base">
              {subtitle}
            </p>
          ) : null}
        </div>
        {action ? <div>{action}</div> : null}
      </div>
    </>
  );
}
