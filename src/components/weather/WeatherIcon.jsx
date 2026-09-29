import { getWeatherIcon } from '../../utils/weatherCodes';

export default function WeatherIcon({
  description,
  size = 32,
  className = '',
}) {
  const Icon = getWeatherIcon(description);
  return <Icon size={size} className={className} aria-label={description} />;
}
