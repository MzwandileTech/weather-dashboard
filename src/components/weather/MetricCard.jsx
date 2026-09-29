export default function MetricCard({
  icon: Icon,
  label,
  value,
  description,
  indicatorColor = 'bg-cyan-400',
}) {
  return (
    <div className="flex items-center justify-between border-b border-slate-700 py-3 last:border-0">
      <div className="flex items-center text-slate-400">
        <Icon size={18} className="mr-3 text-cyan-400" />
        {label}
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="font-semibold text-white">{value}</div>
          {description && (
            <div className="text-xs text-slate-500">{description}</div>
          )}
        </div>
        <div className={`h-1 w-8 rounded-full ${indicatorColor}`} />
      </div>
    </div>
  );
}
