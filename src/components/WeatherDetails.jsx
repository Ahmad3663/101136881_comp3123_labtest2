import React from "react";

const WeatherDetails = ({ weather }) => {
  const { main, wind, clouds } = weather;

  return (
    <section className="weather-details">
      <h3>Details</h3>
      <div className="details-grid">
        <div className="detail-item">
          <span className="detail-label">Feels like</span>
          <span className="detail-value">
            {Math.round(main.feels_like)}&deg;C
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{main.pressure} hPa</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Cloudiness</span>
          <span className="detail-value">{clouds.all}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind speed</span>
          <span className="detail-value">{wind.speed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind direction</span>
          <span className="detail-value">{wind.deg}&deg;</span>
        </div>
      </div>
    </section>
  );
};

export default WeatherDetails;
