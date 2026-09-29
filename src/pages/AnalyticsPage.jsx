import RealDataAnalytics from '../components/weather/RealDataAnalytics';
export default function AnalyticsPage({ location, weather, hourly }) {
  return (
    <div className="analytics-page">
      <RealDataAnalytics
        location={location}
        weather={weather}
        hourly={hourly}
      />
    </div>
  );
}
