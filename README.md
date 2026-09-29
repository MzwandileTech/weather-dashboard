# Isimo Sezulu

Isimo Sezulu is a responsive weather intelligence application built with React and Tailwind CSS. It combines live Open-Meteo forecasts, global location search, automatic browser geolocation, and activity insights derived from current and hourly weather data.

## Features

- Live current conditions, UV, humidity, apparent temperature, wind, hourly forecast, and seven-day forecast from Open-Meteo.
- Worldwide city and suburb search using Open-Meteo Geocoding.
- Automatic browser location with locality resolution through BigDataCloud reverse geocoding.
- Location-aware date, live clock, greeting, and timezone display.
- Outdoor activity scores, comfort signals, and localized weather context calculated from live forecast data.
- Responsive product navigation and saved locations.

## Development

```bash
npm install
npm start
```

Create a production build with `npm run build`.

Weather and geocoding requests use public APIs and require an internet connection. Browser geolocation requires permission and a secure context (localhost is supported).
