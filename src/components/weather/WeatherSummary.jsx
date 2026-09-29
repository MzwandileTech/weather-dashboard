import WeatherIcon from './WeatherIcon';
import { formatTemperature } from '../../utils/formatters';

export default function WeatherSummary({ weather }) {
  if (!weather) return null;
  return (
    <div className="weather-summary">
      <WeatherIcon
        description={weather.description}
        size={74}
        className="weather-hero-icon"
      />
      <div className="temperature">{formatTemperature(weather.temp)}</div>
      <div className="condition">{weather.description}</div>
      <div className="feels-like">
        Feels like {formatTemperature(weather.feelsLike)}
      </div>
    </div>
  );
}
