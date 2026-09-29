import { useState } from 'react';
import Card from '../components/ui/Card';
import Dropdown from '../components/ui/Dropdown';
export default function SettingsPage({ location }) {
  const [unit, setUnit] = useState('celsius');
  const [windUnit, setWindUnit] = useState('ms');
  return (
    <Card>
      <h2 className="mb-6 text-2xl font-bold">Settings</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <Dropdown
          label="Temperature"
          value={unit}
          onChange={setUnit}
          options={[
            { value: 'celsius', label: 'Celsius' },
            { value: 'fahrenheit', label: 'Fahrenheit' },
          ]}
        />
        <Dropdown
          label="Wind speed"
          value={windUnit}
          onChange={setWindUnit}
          options={[
            { value: 'ms', label: 'm/s' },
            { value: 'kph', label: 'km/h' },
          ]}
        />
      </div>
      <p className="mt-8 text-sm text-slate-400">
        Default location: <span className="text-white">{location.name}</span>
      </p>
    </Card>
  );
}
