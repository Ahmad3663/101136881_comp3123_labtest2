import React from "react";

const WeatherCard = ({ weather }) => {
  const { name, sys, main, weather: weatherArr } = weather;
  const weatherInfo = weatherArr && weatherArr[0];
  const iconUrl = weatherInfo
    ? `https://openweathermap.org/img/wn/${weatherInfo.icon}@2x.png`
    : "";

  return (
    <section className="weather-card">
      <div className="weather-main">
        <div>
          <h2>
            {name}, {sys?.country}
          </h2>
          <p className="weather-description">
            {weatherInfo?.main} &mdash; {weatherInfo?.description}
          </p>
        </div>

        <div className="weather-temp">
          {iconUrl && (
            <img
              src={iconUrl}
              alt={weatherInfo?.description || "Weather icon"}
              className="weather-icon"
            />
          )}
          <p className="temperature">
            {Math.round(main?.temp)}&deg;C
          </p>
        </div>
      </div>
    </section>
  );
};

export default WeatherCard;
