export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex rounded-full bg-slate-700 px-3 py-1 text-xs font-semibold text-cyan-300 ${className}`}
    >
      {children}
    </span>
  );
}
