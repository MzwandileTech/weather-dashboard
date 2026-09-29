import { Activity, Camera, MoonStar, Shirt, SunMedium } from 'lucide-react';

function scoreOutdoorHour(hour) {
  const rainPenalty = (hour.precipitationProbability || 0) * 0.55;
  const uvPenalty = Math.max(0, (hour.uvIndex || 0) - 5) * 7;
  const windPenalty = Math.max(0, (hour.wind || 0) - 6) * 2;
  const humidityPenalty = Math.max(0, (hour.humidity || 0) - 75) * 0.35;
  return Math.max(
    0,
    Math.round(100 - rainPenalty - uvPenalty - windPenalty - humidityPenalty),
  );
}

function activityScores(weather, hourly) {
  const bestHour = hourly
    .filter(
      (hour) =>
        Number(hour.time.slice(0, 2)) >= 6 &&
        Number(hour.time.slice(0, 2)) < 20,
    )
    .sort((a, b) => scoreOutdoorHour(b) - scoreOutdoorHour(a))[0];
  const dryScore = Math.max(
    0,
    100 -
      (weather?.humidity || 0) * 0.35 -
      (weather?.cloudCover || 0) * 0.2 -
      (bestHour?.precipitationProbability || 0) * 0.5,
  );
  const runScore = bestHour ? scoreOutdoorHour(bestHour) : 0;
  const photoScore = Math.max(
    0,
    Math.round(
      100 -
        (weather?.cloudCover ?? 0) * 0.45 -
        (weather?.precipitation ?? 0) * 15,
    ),
  );
  const starsHour = hourly
    .filter(
      (hour) =>
        Number(hour.time.slice(0, 2)) >= 20 ||
        Number(hour.time.slice(0, 2)) < 5,
    )
    .sort((a, b) => (a.cloudCover || 0) - (b.cloudCover || 0))[0];
  const starScore = starsHour
    ? Math.max(
        0,
        Math.round(
          100 -
            (starsHour.cloudCover || 0) * 0.8 -
            (starsHour.precipitationProbability || 0) * 0.4,
        ),
      )
    : null;
  return {
    bestHour,
    scores: [
      { label: 'Running', score: runScore, icon: Activity },
      { label: 'Photography', score: photoScore, icon: Camera },
      { label: 'Stargazing', score: starScore, icon: MoonStar },
      {
        label: 'Washing day',
        score: Math.round(dryScore),
        icon: Shirt,
      },
    ],
  };
}

export default function RealDataAnalytics({ location, weather, hourly }) {
  if (!weather || !hourly.length) return null;
  const { bestHour, scores } = activityScores(weather, hourly);
  const peakUv = hourly.reduce(
    (peak, item) => ((item.uvIndex || 0) > (peak.uvIndex || 0) ? item : peak),
    hourly[0],
  );
  const comfortGap = Math.round(weather.feelsLike - weather.temp);
  const context =
    weather.uvIndex >= 6
      ? `High UV in ${location.name}; seek shade around ${peakUv.time} when the index peaks at ${Math.round(peakUv.uvIndex)}.`
      : weather.precipitation >= 0.5
        ? `Rain is falling in ${location.name}. Keep outdoor plans flexible while precipitation continues.`
        : bestHour
          ? `Conditions are most comfortable in ${location.name} around ${bestHour.time}, with a ${scoreOutdoorHour(bestHour)}% outdoor score.`
          : `Current cloud cover is ${weather.cloudCover}%, with humidity at ${weather.humidity}%.`;

  return (
    <section className="real-analytics">
      <div className="analytics-intro">
        <div>
          <p className="eyebrow">Real data analytics</p>
          <h2>Read the atmosphere</h2>
        </div>
      </div>
      <div className="context-insight">
        <SunMedium size={22} />
        <div>
          <span>Local context</span>
          <p>{context}</p>
        </div>
      </div>
      <div className="analytics-details">
        <div className="activity-matrix">
          <h3>Activity outlook</h3>
          {scores.map(({ label, score, icon: Icon }) => (
            <div className="activity-row" key={label}>
              <span className="activity-name">
                <Icon size={16} />
                {label}
              </span>
              <div className="score-track">
                <i style={{ width: `${score ?? 0}%` }} />
              </div>
              <strong>{score === null ? 'N/A' : score}</strong>
            </div>
          ))}
        </div>
        <div className="comfort-panel">
          <h3>Comfort signals</h3>
          <div>
            <span>Dew point</span>
            <strong>{weather.dewPoint ?? 'N/A'}°</strong>
          </div>
          <div>
            <span>Feels-like shift</span>
            <strong>
              {comfortGap > 0 ? '+' : ''}
              {comfortGap}°
            </strong>
          </div>
          <div>
            <span>Rain chance</span>
            <strong>{bestHour?.precipitationProbability ?? 0}%</strong>
          </div>
          <div>
            <span>UV now</span>
            <strong>{Math.round(weather.uvIndex || 0)} / 11</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
