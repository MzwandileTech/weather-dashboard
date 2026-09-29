import { LocateFixed, Moon, RefreshCw, Search, Sun } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import LocationSearch from '../locations/LocationSearch';
import useScrolled from '../../hooks/useScrolled';

const links = [
  ['/', 'Overview'],
  ['/forecast', 'Forecast'],
  ['/locations', 'Locations'],
  ['/analytics', 'Analytics'],
];

export default function Header({
  location,
  query,
  onQueryChange,
  onSearch,
  onRefresh,
  onUseLocation,
  searchResults,
  searching,
  searchError,
  onSelectLocation,
  theme,
  onToggleTheme,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const scrolled = useScrolled();
  return (
    <header className={`product-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="brand-mark">
        <span className="brand-spark">°</span>
        <span>Isimo Sezulu</span>
      </div>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([to, label]) => (
          <NavLink
            end={to === '/'}
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        {searchOpen ? (
          <LocationSearch
            query={query}
            onChange={onQueryChange}
            onSubmit={onSearch}
            onClose={() => setSearchOpen(false)}
            results={searchResults}
            searching={searching}
            searchError={searchError}
            onSelect={(item) => {
              onSelectLocation(item);
              setSearchOpen(false);
            }}
            placeholder="Search locations..."
            compact
          />
        ) : (
          <button
            className="icon-action"
            onClick={() => setSearchOpen(true)}
            aria-label="Search locations"
          >
            <Search size={18} />
          </button>
        )}
        <button
          className="icon-action"
          onClick={onRefresh}
          aria-label="Refresh weather"
        >
          <RefreshCw size={17} />
        </button>
        <button
          className="icon-action location-action"
          onClick={onUseLocation}
          aria-label="Use current location"
        >
          <LocateFixed size={17} />
        </button>
        <button
          className="icon-action"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          aria-pressed={theme === 'light'}
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </div>
    </header>
  );
}
