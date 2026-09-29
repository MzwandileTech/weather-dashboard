import { useCallback, useRef, useState } from 'react';
import { reverseGeocode } from '../services/geocodingApi';

export default function useGeolocation() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const requestPending = useRef(false);

  const requestLocation = useCallback(() => {
    if (requestPending.current) return;
    if (!navigator.geolocation) {
      setError(new Error('Geolocation is not supported by your browser.'));
      return;
    }
    requestPending.current = true;
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          setLocation(await reverseGeocode(coords.latitude, coords.longitude));
        } catch (geocodingError) {
          setError(geocodingError);
        } finally {
          requestPending.current = false;
          setLoading(false);
        }
      },
      (geolocationError) => {
        requestPending.current = false;
        setError(geolocationError);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 300000 },
    );
  }, []);

  return { location, loading, error, requestLocation };
}
