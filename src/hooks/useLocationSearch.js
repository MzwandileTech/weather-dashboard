import { useEffect, useState } from 'react';
import useDebounce from './useDebounce';
import { searchLocations } from '../services/geocodingApi';

export default function useLocationSearch(query) {
  const debouncedQuery = useDebounce(query, 300);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (debouncedQuery.trim().length < 2) {
      setLocations([]);
      setLoading(false);
      return undefined;
    }
    const controller = new AbortController();
    setLoading(true);
    searchLocations(debouncedQuery, controller.signal)
      .then((results) => {
        setLocations(results);
        setError(null);
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [debouncedQuery]);

  return { locations, loading, error };
}
