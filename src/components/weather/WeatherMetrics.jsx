import { Droplet, SunMedium, Sunrise, Sunset, Wind } from 'lucide-react';
import MetricCard from './MetricCard';
import { formatPercentage, formatWindSpeed } from '../../utils/formatters';

export default function WeatherMetrics({ weather }) {
  if (!weather) return null;
  return (
    <div className="weather-metrics">
      <MetricCard
        icon={Droplet}
        label="Humidity"
        value={formatPercentage(weather.humidity)}
        indicatorColor="bg-cyan-400"
      />
      <MetricCard
        icon={Wind}
        label="Wind"
        value={formatWindSpeed(weather.wind)}
        indicatorColor="bg-amber-400"
      />
      <MetricCard
        icon={SunMedium}
        label="UV index"
        value={`${Math.round(weather.uvIndex || 0)} / 11`}
        indicatorColor="bg-emerald-400"
      />
      <MetricCard
        icon={Sunrise}
        label="Sunrise"
        value={weather.sunrise}
        indicatorColor="bg-orange-400"
      />
      <MetricCard
        icon={Sunset}
        label="Sunset"
        value={weather.sunset}
        indicatorColor="bg-rose-400"
      />
    </div>
  );
}
