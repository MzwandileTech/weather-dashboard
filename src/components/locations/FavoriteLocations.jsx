import LocationCard from './LocationCard';
export default function FavoriteLocations({ locations = [], onSelect }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {locations.map((location) => (
        <LocationCard
          key={location.name}
          location={location}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
