import { useCallback, useEffect, useState } from 'react';
import { getWeather } from '../services/weatherApi';

export default function useWeather(location) {
  const [data, setData] = useState({
    current: null,
    forecast: [],
    hourly: [],
    updatedAt: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refresh = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    getWeather(location, controller.signal)
      .then((nextData) => {
        setData(nextData);
        setError(null);
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [location, reloadKey]);
  return {
    weather: data.current,
    forecast: data.forecast,
    hourly: data.hourly,
    updatedAt: data.updatedAt,
    loading,
    error,
    refresh,
  };
}
