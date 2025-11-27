import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";

const DEFAULT_CITY = "Toronto";

const App = () => {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  const fetchWeather = async (cityName) => {
    if (!API_KEY) {
      setError("Missing API key. Please create a .env file with REACT_APP_WEATHER_API_KEY.");
      return;
    }

    if (!cityName) return;

    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found. Please check the spelling.");
        }
        throw new Error("Something went wrong while fetching weather data.");
      }

      const data = await response.json();
      setWeatherData(data);
      setCity(data.name);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  // Fetch default city on initial load
  fetchWeather(DEFAULT_CITY);
}, []);

  const handleSearch = (value) => {
    fetchWeather(value);
  };

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1>Weather Dashboard</h1>
          <p>101136881 &ndash; COMP3123 Lab Test 2</p>
        </header>

        <SearchBar onSearch={handleSearch} initialCity={city} />

        {loading && <p className="status-message">Loading weather...</p>}
        {error && <p className="status-message error">{error}</p>}

        {weatherData && !loading && !error && (
          <>
            <WeatherCard weather={weatherData} />
            <WeatherDetails weather={weatherData} />
          </>
        )}

        <footer className="app-footer">
          <p>Powered by OpenWeatherMap API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
