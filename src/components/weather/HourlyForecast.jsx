import Card from '../ui/Card';
import WeatherIcon from './WeatherIcon';
import { formatTemperature } from '../../utils/formatters';
import { Droplet, Wind } from 'lucide-react';

export default function HourlyForecast({ hourly }) {
  return (
    <Card className="hourly-panel">
      <div className="hourly-heading">
        <h2>Hourly forecast</h2>
      </div>
      <div className="hourly-track" aria-label="24-hour weather forecast">
        {hourly.map((item, index) => (
          <article
            key={item.time}
            className={`hourly-item${index === 0 ? ' is-current' : ''}`}
            aria-current={index === 0 ? 'time' : undefined}
            tabIndex={0}
            aria-label={`${index === 0 ? 'Now' : item.time}, ${formatTemperature(item.temp)}, ${item.condition || item.description}, ${item.precipitationProbability ?? 0}% precipitation`}
          >
            <div className="hourly-time">{index === 0 ? 'Now' : item.time}</div>
            <WeatherIcon
              description={item.description}
              size={29}
              className="hourly-icon"
            />
            <div className="hourly-condition">
              {item.condition || item.description}
            </div>
            <div className="hourly-temp">{formatTemperature(item.temp)}</div>
            <div className="hourly-detail">
              <Droplet size={12} />
              {item.precipitationProbability ?? 0}%
            </div>
            <div className="hourly-wind">
              <Wind size={12} />
              {Math.round(item.wind ?? 0)} m/s
            </div>
          </article>
        ))}
      </div>
    </Card>
  );
}
