import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';
import Card from '../ui/Card';
import WeatherIcon from './WeatherIcon';
import { formatTemperature } from '../../utils/formatters';

export default function Forecast({ forecast }) {
  const temperatures = forecast
    .flatMap((item) => [item.min, item.temp])
    .filter(Number.isFinite);
  const rangeMin = Math.min(...temperatures);
  const rangeMax = Math.max(...temperatures);
  const rangeSpan = Math.max(1, rangeMax - rangeMin);

  return (
    <Card className="forecast-panel">
      <div className="forecast-heading">
        <div>
          <p className="eyebrow">The week ahead</p>
          <h2>7-Day Forecast</h2>
        </div>
      </div>
      <div className="forecast-list">
        {forecast.map((item, index) => {
          const low = Number.isFinite(item.min) ? item.min : item.temp;
          const high = item.temp;
          const left = ((low - rangeMin) / rangeSpan) * 100;
          const width = Math.max(7, ((high - low) / rangeSpan) * 100);
          return (
            <motion.div
              whileHover={{ x: 3 }}
              key={item.date || `${item.day}-${item.temp}`}
              className={`forecast-row${index === 0 ? ' is-today' : ''}`}
            >
              <div className="forecast-day">
                <span className="forecast-day-name">
                  {index === 0 ? 'Today' : item.day}
                </span>
                <span className="forecast-date">
                  {item.date?.slice(5).replace('-', '/')}
                </span>
              </div>
              <div className="forecast-condition">
                <WeatherIcon
                  description={item.description}
                  size={25}
                  className="forecast-icon"
                />
                <span>{item.description}</span>
              </div>
              <div className="forecast-range">
                <span className="forecast-low">{formatTemperature(low)}</span>
                <div
                  className="forecast-temp-track"
                  aria-label={`Temperature range ${formatTemperature(low)} to ${formatTemperature(high)}`}
                >
                  <i
                    style={{
                      left: `${left}%`,
                      width: `${Math.min(width, 100 - left)}%`,
                    }}
                  />
                </div>
                <strong className="forecast-high">
                  {formatTemperature(high)}
                </strong>
              </div>
              <div className="forecast-rain">
                <Droplet size={14} />
                <span>{item.precipitationProbability ?? 0}%</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
