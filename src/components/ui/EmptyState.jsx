export default function EmptyState({ title, message }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-600 p-8 text-center">
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-400">{message}</p>
    </div>
  );
}
