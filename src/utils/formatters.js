export function formatTemperature(value) {
  return `${Math.round(Number(value))}°C`;
}

export function formatWindSpeed(value) {
  return `${Number(value).toFixed(1)} m/s`;
}

export function formatVisibility(value) {
  return `${Number(value).toFixed(1)} km`;
}

export function formatPercentage(value) {
  return `${Math.round(Number(value))}%`;
}

export function formatLocation(location) {
  return location?.name || 'Unknown location';
}
