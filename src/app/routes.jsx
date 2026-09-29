import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import ForecastPage from '../pages/ForecastPage';
import LocationsPage from '../pages/LocationsPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import SettingsPage from '../pages/SettingsPage';

export default function AppRoutes({ state }) {
  const pageProps = {
    location: state.location,
    weather: state.weather,
    forecast: state.forecast,
    hourly: state.hourly,
    loading: state.loading,
    error: state.error,
  };
  return (
    <Routes>
      <Route path="/" element={<Dashboard {...pageProps} />} />
      <Route path="/forecast" element={<ForecastPage {...pageProps} />} />
      <Route path="/map" element={<Navigate to="/" replace />} />
      <Route
        path="/locations"
        element={
          <LocationsPage
            favorites={state.favorites}
            onSelect={state.selectLocation}
            onToggleFavorite={state.toggleFavorite}
          />
        }
      />
      <Route
        path="/analytics"
        element={
          <AnalyticsPage
            location={state.location}
            weather={state.weather}
            hourly={state.hourly}
          />
        }
      />
      <Route
        path="/settings"
        element={<SettingsPage location={state.location} />}
      />
    </Routes>
  );
}
