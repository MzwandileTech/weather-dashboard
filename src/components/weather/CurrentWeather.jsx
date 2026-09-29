import { motion } from 'framer-motion';
import WeatherMetrics from './WeatherMetrics';
import WeatherSummary from './WeatherSummary';

export default function CurrentWeather({ location, weather }) {
  return (
    <motion.section
      className="weather-hero"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="hero-location">
        <p className="eyebrow">Current weather</p>
        <h2>{location.name}</h2>
        <p>{[location.region, location.country].filter(Boolean).join(' · ')}</p>
      </div>
      <WeatherSummary weather={weather} />
      <WeatherMetrics weather={weather} />
    </motion.section>
  );
}
