export default function Button({
  variant = 'secondary',
  icon: Icon,
  children,
  className = '',
  ...props
}) {
  const variants = {
    primary: 'bg-cyan-400 text-slate-950 hover:bg-cyan-300',
    secondary: 'bg-slate-700 text-white hover:bg-slate-600',
    ghost: 'text-slate-300 hover:bg-slate-800',
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}
