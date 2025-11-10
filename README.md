# Weather Dashboard

This project is a fully responsive, visually appealing mock-up of a weather dashboard application, built using **React** and styled with **Tailwind CSS**. It leverages client-side mock data and geolocation features to simulate a real-world weather app experience, without requiring an external weather API.

## Features

- **Real-Time Data Simulation**: Displays current weather details and a 7-day temperature forecast using randomly generated mock data.
- **Fully Responsive Design**: Optimized for seamless viewing on mobile, tablet, and desktop devices.
- **Location Management**:
  - **Random Data Refresh**: The **Data** button cycles through random South African cities and updates the UI and map location.
  - **Search Functionality**: Simulates searching for specific South African cities (e.g., Durban, Pretoria) and updates the display.
  - **Geolocation**: The **My Location** button uses the browser's Geolocation API to fetch your coordinates and updates the map accordingly.
- **Interactive Map**: Integrates **Leaflet** via `react-leaflet` to display the current location, forcing a re-render on every location change.
- **Forecast Chart**: Visualizes the 7-day temperature trend using **react-chartjs-2**.
- **Modern UI**: Smooth layout transitions powered by **framer-motion**.

## Tech Stack

- **Framework**: React  
- **Styling**: Tailwind CSS  
- **Charting**: Chart.js via `react-chartjs-2`  
- **Mapping**: Leaflet via `react-leaflet`  
- **Animation**: Framer Motion  

## Installation and Setup

1. **Clone the repository**:

```bash
git clone [your-repo-url]
cd weather-dashboard-mock
