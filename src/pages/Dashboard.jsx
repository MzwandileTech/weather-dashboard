import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  formatCurrentDate,
  formatCurrentTime,
  formatTimeZone,
  getTimeGreeting,
} from '../utils/dateUtils';
import useCurrentTime from '../hooks/useCurrentTime';
import CurrentWeather from '../components/weather/CurrentWeather';
import Forecast from '../components/weather/Forecast';
import HourlyForecast from '../components/weather/HourlyForecast';
import RealDataAnalytics from '../components/weather/RealDataAnalytics';

export default function Dashboard({
  location,
  weather,
  forecast,
  hourly,
  loading,
  error,
}) {
  const now = useCurrentTime();
  const timezone =
    weather?.timezone ||
    location.timezone ||
    Intl.DateTimeFormat().resolvedOptions().timeZone;
  const mood =
    `${weather?.description || 'clear'}-${weather?.isDay ? 'day' : 'night'}`.replaceAll(
      ' ',
      '-',
    );
  return (
    <div className="dashboard-content" data-mood={mood}>
      <motion.section
        className="welcome-block"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <p className="eyebrow">Your local weather intelligence</p>
          <h1>{getTimeGreeting(now, timezone)}</h1>
          <div className="place-line">
            <MapPin size={16} />
            <span>
              {location.name}
              {location.region
                ? `, ${location.region}`
                : `, ${location.country}`}
            </span>
          </div>
        </div>
        <div className="time-block">
          <p>{formatCurrentDate(now, timezone)}</p>
          <strong>{formatCurrentTime(now, timezone)}</strong>
          <span>{formatTimeZone(now, timezone)}</span>
        </div>
      </motion.section>
      <section className="hero-intro">
        <p className="eyebrow">Current conditions</p>
        <p className="hero-copy">
          {weather?.description
            ? `${weather.description.charAt(0).toUpperCase()}${weather.description.slice(1)} today.`
            : 'Reading the sky now.'}{' '}
          <span>Here&apos;s what&apos;s happening with your weather.</span>
        </p>
      </section>
      {error && (
        <p className="data-error" role="status">
          Live weather is unavailable right now: {error.message}
        </p>
      )}
      {loading && (
        <p className="data-loading" role="status">
          Updating live conditions...
        </p>
      )}
      <CurrentWeather location={location} weather={weather} />
      <section className="section-block">
        <HourlyForecast hourly={hourly} />
      </section>
      <section className="section-block">
        <Forecast forecast={forecast} />
      </section>
      <section className="section-block">
        <RealDataAnalytics
          location={location}
          weather={weather}
          hourly={hourly}
        />
      </section>
    </div>
  );
}
