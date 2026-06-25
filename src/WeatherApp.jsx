import React, { useState } from "react";
import "./WeatherApp.css";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    const cityName = city.trim();

    if (!cityName) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    if (!API_KEY) {
      setError("Weather API key is not configured.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(cityName)}&aqi=no`,
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Unable to fetch weather.");
      }

      setWeather(data);
    } catch (requestError) {
      console.error("Error fetching weather:", requestError);
      setWeather(null);
      setError(requestError.message || "Unable to fetch weather.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <div className="weather-title">Weather App</div>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        onKeyDown={(event) => event.key === "Enter" && getWeather()}
        className="weather-input"
      />

      <button onClick={getWeather} className="weather-btn" disabled={loading}>
        {loading ? "Loading..." : "Search"}
      </button>

      {error && <p role="alert">{error}</p>}

      {weather && (
        <div className="weather-results">
          <h2>
            {weather.location.name}, {weather.location.country}
          </h2>
          <p>{weather.current.condition.text}</p>
          <p>Temperature: {Math.round(weather.current.temp_c)}°C</p>
          <p>Humidity: {weather.current.humidity}%</p>
          <p>Wind Speed: {weather.current.wind_kph} km/h</p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
