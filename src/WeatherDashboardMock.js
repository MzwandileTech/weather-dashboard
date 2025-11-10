import React, { useState } from 'react'; 
import { Line } from 'react-chartjs-2';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { motion } from 'framer-motion';
import { Search, MapPin, RefreshCw, Sunrise, Sunset, Droplet, Wind, Eye, Cloud, Sun, CloudRain, CloudSun } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// Define the list of South African cities and coordinates
const SA_CITIES = [
  { name: 'Cape Town, ZA', lat: -33.9249, lon: 18.4241 },
  { name: 'Johannesburg, ZA', lat: -26.2041, lon: 28.0473 },
  { name: 'Durban, ZA', lat: -29.8587, lon: 31.0218 },
  { name: 'Pretoria, ZA', lat: -25.7479, lon: 28.2293 },
  { name: 'Gqeberha (P.E.), ZA', lat: -33.9608, lon: 25.6022 },
  { name: 'Bloemfontein, ZA', lat: -29.1171, lon: 26.2204 },
  { name: 'East London, ZA', lat: -33.0180, lon: 27.8978 },
];

// Helper function to get a random city from the list
const getRandomCity = (exclude) => {
  const filtered = exclude ? SA_CITIES.filter(c => c.name !== exclude.name) : SA_CITIES;
  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex];
};

// Helper function to map description to Lucide icon
const getWeatherIcon = (description = '') => { 
  const lowerDesc = description.toLowerCase();
  if (lowerDesc.includes('rainy')) return CloudRain;
  if (lowerDesc.includes('cloudy')) return Cloud;
  if (lowerDesc.includes('sun') || lowerDesc.includes('clear')) return Sun;
  return CloudSun; // Default
};

// Helper component for styled detail lines
const DetailLine = ({ Icon, label, value, indicatorColor }) => (
  <div className="flex justify-between items-center py-3 border-b border-slate-700 last:border-b-0">
    <div className="flex items-center text-gray-400">
      <Icon size={18} className="text-cyan-400 mr-3" />
      {label}
    </div>
    <div className="flex items-center gap-3">
      <span className="font-semibold text-white">{value}</span>
      <div className={`w-8 h-1 ${indicatorColor} rounded-full`}></div> 
    </div>
  </div>
);

export default function WeatherDashboardMock() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState(SA_CITIES[0]); 
  const [current, setCurrent] = useState(generateCurrentWeather());
  const [forecast, setForecast] = useState(generateForecast());

  function generateCurrentWeather() {
    const descriptions = ['sunny', 'cloudy', 'rainy', 'partly cloudy'];
    return {
      temp: Math.floor(Math.random() * 30) + 10,
      feelsLike: Math.floor(Math.random() * 5) + 10,
      humidity: Math.floor(Math.random() * 100),
      wind: (Math.random() * 10).toFixed(1),
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      visibility: (Math.random() * 10).toFixed(1),
      sunrise: '06:00 AM',
      sunset: '07:30 PM',
    };
  }

  function generateForecast() {
    const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const descriptions = ['sunny', 'cloudy', 'rainy'];
    return days.slice(0, 7).map(day => ({
      day,
      temp: Math.floor(Math.random() * 25) + 12,
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
    }));
  }

  // Helper: generate weather for a given location
  function generateWeatherForLocation(loc) {
    setCurrent(generateCurrentWeather());
    setForecast(generateForecast());
  }

  // DATA REFRESH: Random SA City
  function refreshData() {
    const newLocation = getRandomCity(location);
    setLocation(newLocation);
    generateWeatherForLocation(newLocation);
  }

  // MY LOCATION
  function useMyLocation() {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const myLoc = {
          name: 'My Current Location',
          lat: pos.coords.latitude,
          lon: pos.coords.longitude
        };
        setLocation(myLoc);
        generateWeatherForLocation(myLoc);
      },
      (error) => console.error("Geolocation error:", error)
    );
  }

  // SEARCH
  function handleSearch(e) {
    e.preventDefault();
    const searchName = query.trim();
    if (!searchName) return;

    const matchedCity = SA_CITIES.find(city =>
      city.name.toLowerCase().includes(searchName.toLowerCase()) ||
      searchName.toLowerCase().includes(city.name.toLowerCase().split(',')[0].trim())
    );

    const newLocation = matchedCity
      ? matchedCity
      : { name: searchName, lat: SA_CITIES[0].lat, lon: SA_CITIES[0].lon }; // fallback

    setLocation(newLocation);
    generateWeatherForLocation(newLocation);
    setQuery('');
  }

  // Chart Data
  const chartData = {
    labels: forecast.map(f => f.day),
    datasets: [{ 
      label: 'Temp (°C)', 
      data: forecast.map(f => f.temp), 
      tension: 0.4, 
      borderColor: '#38bdf8',
      backgroundColor: 'rgba(56, 189, 248, 0.2)',
      pointRadius: 6,
      fill: true 
    }]
  };

  const chartOptions = {
    maintainAspectRatio: false,
    plugins: {
        legend: { labels: { color: 'white' } },
        title: { color: 'white' },
        tooltip: { bodyColor: 'black', titleColor: 'black', backgroundColor: 'white' }
    },
    scales: {
        x: { ticks: { color: 'rgb(156 163 175)' }, grid: { color: 'rgb(55 65 81)' } },
        y: { ticks: { color: 'rgb(156 163 175)' }, grid: { color: 'rgb(55 65 81)' } }
    }
  };

  const CurrentWeatherIcon = getWeatherIcon(current.description);

  return (
    <div className="min-h-screen bg-gray-900 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 pb-4 border-b border-gray-700">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-4 sm:mb-0">
              Weather Dashboard
            </h1>
            <div className="flex items-center gap-3">
              <button onClick={refreshData} className="px-4 py-2 bg-slate-700 text-white shadow-lg rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-slate-600 transition">
                <RefreshCw size={16} /> Data
              </button>
              <button onClick={useMyLocation} className="px-4 py-2 bg-cyan-500 text-slate-900 shadow-lg rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-cyan-600 transition">
                <MapPin size={16} /> My location
              </button>
            </div>
          </div>

          <form onSubmit={handleSearch} className="flex gap-2 mt-4 max-w-xl mx-auto sm:mx-0">
            <div className="relative flex-1">
              <input 
                value={query} 
                onChange={e => setQuery(e.target.value)} 
                placeholder={`Search city (Current: ${location.name})...`} 
                className="w-full px-4 py-3 pr-12 rounded-xl border-2 border-slate-700 bg-slate-800 text-white focus:border-cyan-500 outline-none transition" 
              />
              <button type="submit" className="absolute right-2 top-2/4 -translate-y-2/4 p-2 text-gray-400 hover:text-cyan-500 transition">
                <Search size={20} />
              </button>
            </div>
          </form>
        </header>

        <main className="grid grid-cols-1 gap-6">
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-8 gap-6">
            <motion.section 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="md:col-span-2 lg:col-span-2 bg-slate-800 p-6 rounded-3xl shadow-2xl"
            >
              <h2 className="text-xl font-bold mb-4 text-white">{location.name}</h2>
              <div className="flex flex-col items-center justify-center py-6 bg-slate-700 rounded-2xl mb-6">
                <CurrentWeatherIcon size={80} className="text-cyan-400 mb-2"/>
                <div className="text-7xl font-extrabold text-white -mt-2">{current.temp}°C</div>
                <div className="text-lg text-gray-300 capitalize mt-1">{current.description}</div>
                <div className="text-sm text-gray-400 mt-1">Feels like {current.feelsLike}°C</div>
              </div>
              <div className="text-sm text-gray-400">
                <DetailLine Icon={Droplet} label="Humidity" value={`${current.humidity}%`} indicatorColor={current.humidity > 80 ? 'bg-blue-500' : 'bg-green-500'} />
                <DetailLine Icon={Wind} label="Wind Speed" value={`${current.wind} m/s`} indicatorColor={current.wind > 5 ? 'bg-yellow-500' : 'bg-green-500'}/>
                <DetailLine Icon={Eye} label="Visibility" value={`${current.visibility} km`} indicatorColor={current.visibility > 8 ? 'bg-green-500' : 'bg-yellow-500'}/>
                <DetailLine Icon={Sunrise} label="Sunrise" value={current.sunrise} indicatorColor={'bg-orange-500'}/>
                <DetailLine Icon={Sunset} label="Sunset" value={current.sunset} indicatorColor={'bg-red-500'}/>
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.1 }}
              className="md:col-span-4 lg:col-span-4 bg-slate-800 p-6 rounded-3xl shadow-2xl"
            >
              <h2 className="text-xl font-bold mb-4 text-white">7-Day Forecast</h2>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-3 overflow-x-auto">
                {forecast.map((item, index) => {
                  const ForecastIcon = getWeatherIcon(item.description);
                  return (
                    <div 
                      key={index} 
                      className="flex-shrink-0 text-center p-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition duration-300"
                    >
                      <div className="font-medium text-gray-400 text-sm mb-1">{item.day}</div>
                      <ForecastIcon size={28} className="mx-auto text-cyan-400 mb-1" />
                      <div className="text-lg font-bold text-white">{item.temp}°C</div>
                      <div className="text-xs text-gray-400 capitalize mt-1 hidden sm:block">{item.description}</div>
                    </div>
                  );
                })}
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.2 }}
              className="md:col-span-2 lg:col-span-2 bg-slate-800 p-6 rounded-3xl shadow-2xl"
            >
              <h2 className="text-xl font-bold mb-4 text-white">Temp Trend</h2>
              <div className="w-full h-72">
                <Line data={chartData} options={chartOptions}/> 
              </div>
            </motion.section>
          </div>

          <motion.section 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.3 }}
            className="bg-slate-800 p-6 rounded-3xl shadow-2xl"
          >
            <h2 className="text-xl font-bold mb-4 text-white">Interactive Map</h2>
            <div className="w-full h-96 rounded-2xl overflow-hidden border border-slate-700">
              <MapContainer key={`${location.lat}-${location.lon}`} center={[location.lat, location.lon]} zoom={10} style={{ height: '100%', width: '100%' }}>
                <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={[location.lat, location.lon]}>
                  <Popup>{location.name}<br/>Temp: {current.temp}°C</Popup>
                </Marker>
              </MapContainer>
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  );
}
