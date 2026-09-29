import {
  CloudSun,
  LocateFixed,
  Menu,
  Moon,
  RefreshCw,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import LocationSearch from '../locations/LocationSearch';
import useScrolled from '../../hooks/useScrolled';

const links = [
  ['/', 'Overview'],
  ['/forecast', 'Forecast'],
  ['/locations', 'Locations'],
  ['/analytics', 'Analytics'],
  ['/settings', 'Settings'],
];

export default function MobileNav({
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
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const scrolled = useScrolled();
  return (
    <div className={`mobile-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="mobile-nav-bar">
        <div className="brand-mark">
          <span className="brand-spark">°</span>
          <span>Isimo Sezulu</span>
        </div>
        <div className="mobile-actions">
          <button
            className="icon-action"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            aria-pressed={theme === 'light'}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button
            className="icon-action"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search locations"
          >
            <Search size={18} />
          </button>
          <button
            className="icon-action"
            onClick={onRefresh}
            aria-label="Refresh weather"
          >
            <RefreshCw size={17} />
          </button>
          <button
            className="icon-action"
            onClick={onUseLocation}
            aria-label="Use current location"
          >
            <LocateFixed size={17} />
          </button>
          <button
            className="icon-action"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {searchOpen && (
        <div className="mobile-search">
          <LocationSearch
            query={query}
            onChange={onQueryChange}
            onSubmit={onSearch}
            placeholder="Search any city or suburb"
            compact
            results={searchResults}
            searching={searching}
            searchError={searchError}
            onSelect={(item) => {
              onSelectLocation(item);
              setSearchOpen(false);
            }}
          />
        </div>
      )}
      {open && (
        <nav className="mobile-menu">
          {links.map(([to, label]) => (
            <NavLink
              onClick={() => setOpen(false)}
              end={to === '/'}
              key={to}
              to={to}
            >
              {label}
              <CloudSun size={15} />
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}
