import { Cloud, CloudRain, CloudSun, Sun } from 'lucide-react';

export const WEATHER_CONDITIONS = {
  sunny: { label: 'Sunny', description: 'Clear skies', icon: Sun },
  cloudy: { label: 'Cloudy', description: 'Overcast conditions', icon: Cloud },
  rainy: { label: 'Rainy', description: 'Light rain nearby', icon: CloudRain },
  'partly cloudy': {
    label: 'Partly cloudy',
    description: 'Sun and clouds',
    icon: CloudSun,
  },
};

export function getWeatherDescription(code) {
  if ([0].includes(code)) return 'sunny';
  if ([1, 2].includes(code)) return 'partly cloudy';
  if ([3, 45, 48, 71, 73, 75, 77, 85, 86].includes(code)) return 'cloudy';
  if (
    [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(
      code,
    )
  )
    return 'rainy';
  return 'partly cloudy';
}

export function getWeatherCondition(description = '') {
  const key = description.toLowerCase();
  return WEATHER_CONDITIONS[key] || WEATHER_CONDITIONS['partly cloudy'];
}

export function getWeatherIcon(description) {
  return getWeatherCondition(description).icon;
}
