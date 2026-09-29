import { Search } from 'lucide-react';
export default function LocationSearch({
  query,
  onChange,
  onSubmit,
  placeholder,
  onClose,
  results = [],
  searching = false,
  searchError = '',
  onSelect,
  compact = false,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className={compact ? 'compact-search' : 'relative max-w-xl'}
    >
      <input
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={
          compact
            ? 'compact-search-input'
            : 'w-full rounded-xl border-2 border-slate-700 bg-slate-800 px-4 py-3 pr-12 text-white outline-none transition focus:border-cyan-500'
        }
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-cyan-400"
        aria-label="Search"
      >
        <Search size={20} />
      </button>
      {onClose && (
        <button
          type="button"
          className="search-close"
          onClick={onClose}
          aria-label="Close search"
        >
          Esc
        </button>
      )}
      {(compact || onSelect) && query.trim().length >= 2 && (
        <div
          className={
            compact ? 'search-results' : 'search-results search-results-page'
          }
        >
          {searchError && <div className="search-status">{searchError}</div>}
          {!searchError && searching && (
            <div className="search-status">Searching the world...</div>
          )}
          {!searchError && !searching && results.length === 0 && (
            <div className="search-status">No places found</div>
          )}
          {results.map((result) => (
            <button
              key={`${result.lat}-${result.lon}`}
              type="button"
              onClick={() => onSelect(result)}
            >
              <span>
                {result.name}
                {result.region ? `, ${result.region}` : ''}
              </span>
              <small>{result.country}</small>
            </button>
          ))}
        </div>
      )}
    </form>
  );
}
