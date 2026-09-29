export default function Skeleton({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-700 ${className}`}
      aria-hidden="true"
    />
  );
}
