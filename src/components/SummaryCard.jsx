export default function SummaryCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = 'neutral',
}) {
  const toneStyles = {
    neutral: {
      valueClass: 'text-slate-900 dark:text-slate-100',
      iconBox: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400',
    },
    income: {
      valueClass: 'text-emerald-600 dark:text-emerald-400',
      iconBox: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
    },
    expense: {
      valueClass: 'text-red-600 dark:text-red-400',
      iconBox: 'bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400',
    },
  };

  const activeTone = toneStyles[tone] || toneStyles.neutral;

  return (
    <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p
            className={`mt-2 text-2xl font-semibold tracking-tight tabular-nums truncate ${activeTone.valueClass}`}
            title={String(value)}
          >
            {value}
          </p>
        </div>
        {Icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${activeTone.iconBox}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
      </div>
      {subtitle && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 truncate">
          {subtitle}
        </p>
      )}
    </div>
  );
}
