export default function Card({ children, className = '' }) {
  return (
    <section className={`rounded-2xl bg-slate-800 p-6 shadow-xl ${className}`}>
      {children}
    </section>
  );
}
