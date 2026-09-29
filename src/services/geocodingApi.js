export async function searchLocations(query, signal) {
  const normalized = query.trim();
  if (normalized.length < 2) return [];
  const params = new URLSearchParams({
    name: normalized,
    count: '8',
    language: 'en',
    format: 'json',
  });
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?${params}`,
    { signal },
  );
  if (!response.ok)
    throw new Error(`Location search returned ${response.status}`);
  const { results = [] } = await response.json();
  return results.map((result) => ({
    name: result.name,
    country: result.country || result.country_code,
    region: result.admin1 || '',
    lat: result.latitude,
    lon: result.longitude,
    timezone: result.timezone || 'UTC',
  }));
}

export async function reverseGeocode(latitude, longitude, signal) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: 'en',
  });
  const response = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?${params}`,
    { signal },
  );
  if (!response.ok)
    throw new Error(`Reverse geocoding returned ${response.status}`);
  const result = await response.json();
  const locality =
    result.locality ||
    result.city ||
    result.localityInfo?.administrative?.[2]?.name;
  const city = result.city || result.localityInfo?.administrative?.[1]?.name;
  const name =
    locality && city && locality.toLowerCase() !== city.toLowerCase()
      ? `${locality}, ${city}`
      : locality || city || result.principalSubdivision;
  if (!name)
    throw new Error(
      'Could not resolve a named location for these coordinates.',
    );
  return {
    name,
    country: result.countryName || '',
    region: result.principalSubdivision || '',
    lat: latitude,
    lon: longitude,
  };
}
