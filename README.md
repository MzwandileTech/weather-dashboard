Weather Dashboard

This project is a fully responsive, visually appealing mock-up of a weather dashboard application, built using React and styled with Tailwind CSS. It uses client-side mock data and geolocation features to simulate a real-world application without needing an external weather API.

Features

Real-Time Data Simulation: Displays current weather details and a 7-day temperature forecast using randomly generated, mock data.

Fully Responsive Design: Optimized for seamless viewing on mobile, tablet, and desktop devices.

Location Management:

Random Data Refresh: The Data button cycles through random South African cities and updates the UI and map location.

Search Functionality: Simulates searching for specific SA cities (e.g., 'Durban', 'Pretoria') and updates the display.

Geolocation: The My location button uses the browser's Geolocation API to get the user's real coordinates and updates the map accordingly.

Interactive Map: Integrates the Leaflet library (react-leaflet) to display the current location on an interactive map, forcing a re-render on every location change.

Forecast Chart: Uses react-chartjs-2 to visualize the 7-day temperature trend.

Modern UI: Utilizes framer-motion for smooth layout transitions.

Tech Stack

Framework: React

Styling: Tailwind CSS

Charting: Chart.js via react-chartjs-2

Mapping: Leaflet via react-leaflet

Animation: Framer Motion

Installation and Setup

Clone the Repository (if applicable):

git clone [your-repo-url]
cd weather-dashboard-mock


Install Dependencies:

npm install


Run the Application:

npm start


The application should open automatically in your browser at http://localhost:3000. 