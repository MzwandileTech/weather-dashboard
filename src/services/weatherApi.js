import {
  getWeatherCondition,
  getWeatherDescription,
} from '../utils/weatherCodes';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

function formatClock(value) {
  return value ? value.slice(11, 16) : '--:--';
}

export async function getWeather(location, signal) {
  const params = new URLSearchParams({
    latitude: String(location.lat),
    longitude: String(location.lon),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,dew_point_2m,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,uv_index',
    hourly:
      'temperature_2m,relative_humidity_2m,dew_point_2m,precipitation_probability,precipitation,weather_code,cloud_cover,uv_index,wind_speed_10m',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max',
    timezone: location.timezone || 'auto',
    forecast_days: '7',
    wind_speed_unit: 'ms',
  });
  const response = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!response.ok)
    throw new Error(`Weather service returned ${response.status}`);
  const payload = await response.json();
  const { current, hourly, daily } = payload;
  const hourlyStart = Math.max(
    0,
    hourly.time.findIndex((time) => time >= current.time),
  );
  const forecastHours = hourly.time.slice(hourlyStart, hourlyStart + 24);
  return {
    current: {
      temp: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      wind: current.wind_speed_10m,
      dewPoint: current.dew_point_2m,
      description: getWeatherDescription(current.weather_code),
      weatherCode: current.weather_code,
      visibility: null,
      sunrise: formatClock(daily.sunrise[0]),
      sunset: formatClock(daily.sunset[0]),
      uvIndex: current.uv_index,
      cloudCover: current.cloud_cover,
      precipitation: current.precipitation,
      windDirection: current.wind_direction_10m,
      isDay: Boolean(current.is_day),
      timezone: payload.timezone,
    },
    hourly: forecastHours.map((time, offset) => {
      const index = hourlyStart + offset;
      const description = getWeatherDescription(hourly.weather_code[index]);
      return {
        time: time.slice(11, 16),
        temp: hourly.temperature_2m[index],
        humidity: hourly.relative_humidity_2m[index],
        dewPoint: hourly.dew_point_2m[index],
        precipitationProbability: hourly.precipitation_probability[index],
        precipitation: hourly.precipitation[index],
        cloudCover: hourly.cloud_cover[index],
        uvIndex: hourly.uv_index[index],
        wind: hourly.wind_speed_10m[index],
        description,
        condition: getWeatherCondition(description).label,
      };
    }),
    forecast: daily.time.map((date, index) => ({
      date,
      day: new Intl.DateTimeFormat('en', {
        weekday: 'short',
        timeZone: 'UTC',
      }).format(new Date(`${date}T00:00:00Z`)),
      temp: daily.temperature_2m_max[index],
      min: daily.temperature_2m_min[index],
      description: getWeatherDescription(daily.weather_code[index]),
      precipitationProbability: daily.precipitation_probability_max[index],
      uvIndex: daily.uv_index_max[index],
      sunrise: daily.sunrise[index],
      sunset: daily.sunset[index],
    })),
    timezone: payload.timezone,
    updatedAt: new Date(),
  };
}

export const getCurrentWeather = getWeather;
export const getForecast = getWeather;
export const getHourlyForecast = getWeather;
