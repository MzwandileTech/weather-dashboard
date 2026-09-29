import Forecast from '../components/weather/Forecast';
import HourlyForecast from '../components/weather/HourlyForecast';
export default function ForecastPage({ forecast, hourly }) {
  return (
    <div className="grid gap-6">
      <Forecast forecast={forecast} />
      <HourlyForecast hourly={hourly} />
    </div>
  );
}
