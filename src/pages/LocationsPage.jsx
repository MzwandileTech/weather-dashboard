import { useState } from 'react';
import Card from '../components/ui/Card';
import LocationSearch from '../components/locations/LocationSearch';
import FavoriteLocations from '../components/locations/FavoriteLocations';
import useLocationSearch from '../hooks/useLocationSearch';
export default function LocationsPage({
  favorites,
  onSelect,
  onToggleFavorite,
}) {
  const [query, setQuery] = useState('');
  const { locations: results, loading } = useLocationSearch(query);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <h2 className="mb-4 text-xl font-bold">Find a location</h2>
        <LocationSearch
          query={query}
          onChange={setQuery}
          onSubmit={(event) => event.preventDefault()}
          placeholder="Search any city or suburb worldwide"
          results={results}
          searching={loading}
          onSelect={(location) => {
            onSelect(location);
            setQuery('');
          }}
        />
      </Card>
      <Card>
        <h2 className="mb-4 text-xl font-bold">Favorite locations</h2>
        <FavoriteLocations
          locations={favorites}
          onSelect={onSelect}
          onToggleFavorite={onToggleFavorite}
        />
      </Card>
    </div>
  );
}
