import { MapPin } from 'lucide-react';
export default function LocationCard({ location, onSelect }) {
  return (
    <button
      onClick={() => onSelect(location)}
      className="flex w-full items-center gap-3 rounded-xl bg-slate-700 p-4 text-left transition hover:bg-slate-600"
    >
      <MapPin className="text-cyan-400" size={20} />
      <span className="font-semibold text-white">{location.name}</span>
    </button>
  );
}
