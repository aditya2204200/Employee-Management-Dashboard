export default function StatCard({
  title,
  value,
  icon: Icon,
  colorClass,
  subtitle,
  badge,
}) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <div className="flex items-baseline gap-2.5 mt-2">
            <p className="text-3xl font-bold text-slate-900 tracking-tight">
              {value}
            </p>
            {badge && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-1.5">{subtitle}</p>
          )}
        </div>
        <div
          className={`p-3 rounded-xl transition-transform duration-200 group-hover:scale-110 ${colorClass}`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
