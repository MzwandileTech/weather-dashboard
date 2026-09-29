import { BrowserRouter } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import AppRoutes from './routes';
import { DEFAULT_LOCATION } from '../constants/locations';
import useGeolocation from '../hooks/useGeolocation';
import useLocalStorage from '../hooks/useLocalStorage';
import useLocationSearch from '../hooks/useLocationSearch';
import useWeather from '../hooks/useWeather';
import { searchLocations } from '../services/geocodingApi';

export default function App() {
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [query, setQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const manualLocationSelection = useRef(false);
  const [favorites, setFavorites] = useLocalStorage('weather-favorites', [
    DEFAULT_LOCATION,
  ]);
  const [theme, setTheme] = useLocalStorage('isimo-theme', 'dark');
  const weatherState = useWeather(location);
  const geolocation = useGeolocation();
  const { locations: searchResults, loading: searching } =
    useLocationSearch(query);

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', theme === 'light');
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    geolocation.requestLocation();
  }, [geolocation.requestLocation]);

  useEffect(() => {
    if (geolocation.location && !manualLocationSelection.current) {
      setLocation(geolocation.location);
    }
  }, [geolocation.location]);

  async function handleSearch(event) {
    event.preventDefault();
    setSearchError('');
    try {
      const results = await searchLocations(query);
      if (results[0]) {
        selectLocation(results[0]);
      } else {
        setSearchError('No matching places found. Try a city or suburb name.');
      }
    } catch {
      setSearchError('Location search is temporarily unavailable.');
    }
  }
  function refresh() {
    weatherState.refresh();
  }
  function requestCurrentLocation() {
    manualLocationSelection.current = false;
    geolocation.requestLocation();
  }
  function selectLocation(nextLocation) {
    manualLocationSelection.current = true;
    setLocation(nextLocation);
    setQuery('');
    if (!favorites.some((item) => item.name === nextLocation.name))
      setFavorites([...favorites, nextLocation]);
  }
  function handleQueryChange(nextQuery) {
    setQuery(nextQuery);
    setSearchError('');
  }
  function toggleFavorite(nextLocation) {
    setFavorites(
      favorites.some((item) => item.name === nextLocation.name)
        ? favorites.filter((item) => item.name !== nextLocation.name)
        : [...favorites, nextLocation],
    );
  }

  const state = {
    location,
    favorites,
    ...weatherState,
    selectLocation,
    toggleFavorite,
  };
  const headerProps = {
    location,
    query,
    onQueryChange: handleQueryChange,
    onSearch: handleSearch,
    searchResults,
    searching,
    searchError,
    onSelectLocation: selectLocation,
    theme,
    onToggleTheme: () =>
      setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    onRefresh: refresh,
    onUseLocation: requestCurrentLocation,
    updatedAt: weatherState.updatedAt,
  };
  return (
    <BrowserRouter>
      <DashboardLayout headerProps={headerProps}>
        <AppRoutes state={state} />
      </DashboardLayout>
    </BrowserRouter>
  );
}
