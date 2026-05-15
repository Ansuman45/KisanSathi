import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Weather.css";

const Weather = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("current");
  const [selectedLocation, setSelectedLocation] = useState("farm");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sample weather data
  const sampleData = {
    current: {
      location: "Farm Location, Punjab",
      temperature: 32,
      feelsLike: 35,
      condition: "Sunny",
      icon: "☀️",
      humidity: 65,
      windSpeed: 12,
      windDirection: "NE",
      pressure: 1013,
      visibility: 10,
      uvIndex: 8,
      sunrise: "6:15 AM",
      sunset: "6:45 PM",
      lastUpdated: "Just now"
    },
    hourly: [
      { time: "Now", temp: 32, condition: "Sunny", icon: "☀️", precipitation: 0 },
      { time: "1 PM", temp: 33, condition: "Sunny", icon: "☀️", precipitation: 0 },
      { time: "2 PM", temp: 34, condition: "Partly Cloudy", icon: "⛅", precipitation: 0 },
      { time: "3 PM", temp: 33, condition: "Partly Cloudy", icon: "⛅", precipitation: 0 },
      { time: "4 PM", temp: 32, condition: "Cloudy", icon: "☁️", precipitation: 10 },
      { time: "5 PM", temp: 31, condition: "Cloudy", icon: "☁️", precipitation: 20 },
      { time: "6 PM", temp: 29, condition: "Light Rain", icon: "🌦️", precipitation: 40 },
      { time: "7 PM", temp: 28, condition: "Light Rain", icon: "🌦️", precipitation: 30 },
      { time: "8 PM", temp: 27, condition: "Clear", icon: "🌙", precipitation: 0 }
    ],
    daily: [
      { day: "Today", high: 34, low: 26, condition: "Sunny", icon: "☀️", precipitation: 10, wind: 12 },
      { day: "Wed", high: 33, low: 25, condition: "Partly Cloudy", icon: "⛅", precipitation: 20, wind: 14 },
      { day: "Thu", high: 31, low: 24, condition: "Rain", icon: "🌧️", precipitation: 80, wind: 16 },
      { day: "Fri", high: 30, low: 23, condition: "Thunderstorms", icon: "⛈️", precipitation: 90, wind: 18 },
      { day: "Sat", high: 32, low: 24, condition: "Cloudy", icon: "☁️", precipitation: 30, wind: 13 },
      { day: "Sun", high: 33, low: 25, condition: "Sunny", icon: "☀️", precipitation: 0, wind: 11 },
      { day: "Mon", high: 34, low: 26, condition: "Sunny", icon: "☀️", precipitation: 0, wind: 10 }
    ],
    alerts: [
      {
        id: 1,
        type: "rain",
        severity: "warning",
        title: "Heavy Rainfall Alert",
        message: "Heavy rainfall expected tomorrow. Take necessary precautions for crops.",
        time: "Starts: Tomorrow 2 PM",
        action: "Delay irrigation and protect sensitive crops"
      },
      {
        id: 2,
        type: "wind",
        severity: "info",
        title: "Strong Winds Expected",
        message: "Wind speeds may reach 25 km/h on Thursday.",
        time: "Thursday 10 AM - 4 PM",
        action: "Secure loose equipment and structures"
      }
    ],
    farming: {
      soilMoisture: "Optimal",
      irrigation: "Not needed today",
      pestRisk: "Low",
      growthCondition: "Excellent",
      recommendations: [
        "Ideal conditions for wheat growth",
        "Monitor soil moisture after tomorrow's rain",
        "Good day for fertilizer application"
      ]
    },
    locations: [
      { id: "farm", name: "Main Farm", coordinates: "30.7333° N, 76.7794° E" },
      { id: "field1", name: "North Field", coordinates: "30.7350° N, 76.7800° E" },
      { id: "field2", name: "South Field", coordinates: "30.7310° N, 76.7780° E" }
    ]
  };

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setWeatherData(sampleData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const getUVIndexLevel = (uvIndex) => {
    if (uvIndex <= 2) return { level: "Low", color: "#4caf50" };
    if (uvIndex <= 5) return { level: "Moderate", color: "#ff9800" };
    if (uvIndex <= 7) return { level: "High", color: "#f44336" };
    return { level: "Very High", color: "#d32f2f" };
  };

  const getWindDirectionIcon = (direction) => {
    const directions = {
      'N': '⬆️', 'NE': '↗️', 'E': '➡️', 'SE': '↘️',
      'S': '⬇️', 'SW': '↙️', 'W': '⬅️', 'NW': '↖️'
    };
    return directions[direction] || '↗️';
  };

  const getPrecipitationColor = (percentage) => {
    if (percentage === 0) return "#4caf50";
    if (percentage <= 30) return "#ff9800";
    if (percentage <= 60) return "#f44336";
    return "#d32f2f";
  };

  const renderCurrentWeather = () => {
    if (!weatherData) return null;

    const { current } = weatherData;
    const uvInfo = getUVIndexLevel(current.uvIndex);

    return (
      <div className="current-weather">
        <div className="weather-header">
          <div className="location-info">
            <h2>{current.location}</h2>
            <p>Last updated: {current.lastUpdated}</p>
          </div>
          <div className="location-selector">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="location-select"
            >
              {sampleData.locations.map(loc => (
                <option key={loc.id} value={loc.id}>{loc.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="current-main">
          <div className="temperature-section">
            <div className="current-temp">
              <span className="temp-value">{current.temperature}</span>
              <span className="temp-unit">°C</span>
            </div>
            <div className="weather-condition">
              <span className="weather-icon">{current.icon}</span>
              <span className="condition-text">{current.condition}</span>
            </div>
            <div className="feels-like">
              Feels like {current.feelsLike}°C
            </div>
          </div>

          <div className="weather-details">
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-icon">💧</span>
                <div className="detail-info">
                  <div className="detail-label">Humidity</div>
                  <div className="detail-value">{current.humidity}%</div>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">💨</span>
                <div className="detail-info">
                  <div className="detail-label">Wind</div>
                  <div className="detail-value">
                    {current.windSpeed} km/h {getWindDirectionIcon(current.windDirection)}
                  </div>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">📊</span>
                <div className="detail-info">
                  <div className="detail-label">Pressure</div>
                  <div className="detail-value">{current.pressure} hPa</div>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">👁️</span>
                <div className="detail-info">
                  <div className="detail-label">Visibility</div>
                  <div className="detail-value">{current.visibility} km</div>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">☀️</span>
                <div className="detail-info">
                  <div className="detail-label">UV Index</div>
                  <div
                    className="detail-value uv-index"
                    style={{ color: uvInfo.color }}
                  >
                    {current.uvIndex} - {uvInfo.level}
                  </div>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🌅</span>
                <div className="detail-info">
                  <div className="detail-label">Sunrise/Sunset</div>
                  <div className="detail-value">{current.sunrise} / {current.sunset}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderHourlyForecast = () => {
    if (!weatherData) return null;

    return (
      <div className="hourly-forecast">
        <h3>24-Hour Forecast</h3>
        <div className="hourly-scroll">
          {weatherData.hourly.map((hour, index) => (
            <div key={index} className="hour-item">
              <div className="hour-time">{hour.time}</div>
              <div className="hour-icon">{hour.icon}</div>
              <div className="hour-temp">{hour.temp}°</div>
              <div className="hour-precipitation">
                <div
                  className="precip-bar"
                  style={{
                    height: `${hour.precipitation}%`,
                    backgroundColor: getPrecipitationColor(hour.precipitation)
                  }}
                ></div>
                <span className="precip-value">{hour.precipitation}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderDailyForecast = () => {
    if (!weatherData) return null;

    return (
      <div className="daily-forecast">
        <h3>7-Day Forecast</h3>
        <div className="daily-list">
          {weatherData.daily.map((day, index) => (
            <div key={index} className="day-item">
              <div className="day-name">{day.day}</div>
              <div className="day-icon">{day.icon}</div>
              <div className="day-condition">{day.condition}</div>
              <div className="day-precipitation">
                <span className="precip-icon">💧</span>
                <span>{day.precipitation}%</span>
              </div>
              <div className="day-temps">
                <span className="high-temp">{day.high}°</span>
                <span className="low-temp">{day.low}°</span>
              </div>
              <div className="day-wind">
                <span className="wind-icon">💨</span>
                <span>{day.wind} km/h</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderWeatherAlerts = () => {
    if (!weatherData) return null;

    return (
      <div className="weather-alerts">
        <h3>🌩️ Weather Alerts & Warnings</h3>
        <div className="alerts-list">
          {weatherData.alerts.map(alert => (
            <div key={alert.id} className={`alert-card ${alert.severity}`}>
              <div className="alert-header">
                <div className="alert-type">
                  <span className="alert-icon">
                    {alert.type === "rain" ? "🌧️" :
                      alert.type === "wind" ? "💨" : "⚠️"}
                  </span>
                  <span className="alert-title">{alert.title}</span>
                </div>
                <div className="alert-time">{alert.time}</div>
              </div>
              <div className="alert-message">{alert.message}</div>
              <div className="alert-action">
                <strong>Action:</strong> {alert.action}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderFarmingInsights = () => {
    if (!weatherData) return null;

    const { farming } = weatherData;

    return (
      <div className="farming-insights">
        <h3>🌱 Farming Conditions</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-icon">💧</div>
            <div className="insight-content">
              <div className="insight-label">Soil Moisture</div>
              <div className="insight-value">{farming.soilMoisture}</div>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">🚿</div>
            <div className="insight-content">
              <div className="insight-label">Irrigation</div>
              <div className="insight-value">{farming.irrigation}</div>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">🐛</div>
            <div className="insight-content">
              <div className="insight-label">Pest Risk</div>
              <div className="insight-value">{farming.pestRisk}</div>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">🌿</div>
            <div className="insight-content">
              <div className="insight-label">Growth Condition</div>
              <div className="insight-value">{farming.growthCondition}</div>
            </div>
          </div>
        </div>

        <div className="recommendations">
          <h4>💡 Farming Recommendations</h4>
          <div className="recommendations-list">
            {farming.recommendations.map((rec, index) => (
              <div key={index} className="recommendation-item">
                <span className="rec-icon">✅</span>
                <span className="rec-text">{rec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderRadarMap = () => {
    return (
      <div className="radar-map">
        <h3>📡 Precipitation Radar</h3>
        <div className="map-container">
          <div className="map-placeholder">
            <div className="radar-animation">
              <div className="radar-sweep"></div>
            </div>
            <div className="map-overlay">
              <div className="map-info">
                <h4>Live Weather Radar</h4>
                <p>Real-time precipitation tracking for your farm area</p>
                <div className="radar-legend">
                  <div className="legend-item">
                    <span className="legend-color light-rain"></span>
                    <span>Light Rain</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-color moderate-rain"></span>
                    <span>Moderate Rain</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-color heavy-rain"></span>
                    <span>Heavy Rain</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="radar-stats">
          <div className="radar-stat">
            <div className="stat-value">No rain</div>
            <div className="stat-label">Current</div>
          </div>
          <div className="radar-stat">
            <div className="stat-value">40%</div>
            <div className="stat-label">Chance in 2h</div>
          </div>
          <div className="radar-stat">
            <div className="stat-value">NE</div>
            <div className="stat-label">Storm Direction</div>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="weather-container">
        <aside className="weather-sidebar">
          {/* Sidebar skeleton */}
        </aside>
        <div className="weather-main-content">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading weather data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="weather-container">
      {/* Sidebar */}
      <aside className="weather-sidebar">
        <div className="sidebar-header">
          <div className="logo-container" onClick={() => navigate("/Home")}>
            <div className="logo-icon">🌾</div>
            <h2 className="sidebar-logo">KisanSathi</h2>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            <li className="menu-item" onClick={() => navigate("/Profile")}>
              <span className="menu-icon">👤</span>
              <span className="menu-text">Profile</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Home")}>
              <span className="menu-icon">🏠</span>
              <span className="menu-text">Home</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Cropdisease")}>
              <span className="menu-icon">🌿</span>
              <span className="menu-text">Crop Disease</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Analytics")}>
              <span className="menu-icon">📊</span>
              <span className="menu-text">Analytics</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Market")}>
              <span className="menu-icon">💰</span>
              <span className="menu-text">Market Prices</span>
            </li>
            <li className="menu-item active" onClick={() => navigate("/Weather")}>
              <span className="menu-icon">🌤️</span>
              <span className="menu-text">Weather</span>
            </li>
          </ul>

          <div className="sidebar-divider"></div>

          <ul className="sidebar-menu secondary-menu">
            <li className="menu-item" onClick={() => navigate("/Expert")}>
              <span className="menu-icon">💬</span>
              <span className="menu-text">Expert Help</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Help")}>
              <span className="menu-icon">❓</span>
              <span className="menu-text">Help & Support</span>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="weather-main-content">
        {/* Top Navigation */}
        <header className="weather-top-nav">
          <div className="nav-left">
            <h1 className="page-title">Farm Weather</h1>
            <p className="page-subtitle">Real-time weather monitoring and farming insights</p>
          </div>
          <div className="nav-right">
            <button className="nav-btn" onClick={() => navigate("/Home")}>
              <span className="btn-icon">🏠</span>
              Back to Home
            </button>
          </div>
        </header>

        <div className="weather-content">
          {/* Tab Navigation */}
          <div className="weather-tabs">
            <div className="tab-header">
              <button
                className={`tab-btn ${activeTab === "current" ? "active" : ""}`}
                onClick={() => setActiveTab("current")}
              >
                🌤️ Current
              </button>
              <button
                className={`tab-btn ${activeTab === "hourly" ? "active" : ""}`}
                onClick={() => setActiveTab("hourly")}
              >
                📅 Hourly
              </button>
              <button
                className={`tab-btn ${activeTab === "daily" ? "active" : ""}`}
                onClick={() => setActiveTab("daily")}
              >
                📆 7-Day
              </button>
              <button
                className={`tab-btn ${activeTab === "radar" ? "active" : ""}`}
                onClick={() => setActiveTab("radar")}
              >
                📡 Radar
              </button>
            </div>

            <div className="tab-content">
              {/* Current Weather Tab */}
              {activeTab === "current" && (
                <div className="current-tab">
                  <div className="current-layout">
                    <div className="left-column">
                      {renderCurrentWeather()}
                      {renderWeatherAlerts()}
                    </div>
                    <div className="right-column">
                      {renderFarmingInsights()}
                    </div>
                  </div>
                </div>
              )}

              {/* Hourly Forecast Tab */}
              {activeTab === "hourly" && (
                <div className="hourly-tab">
                  {renderCurrentWeather()}
                  {renderHourlyForecast()}
                  {renderWeatherAlerts()}
                </div>
              )}

              {/* Daily Forecast Tab */}
              {activeTab === "daily" && (
                <div className="daily-tab">
                  {renderCurrentWeather()}
                  {renderDailyForecast()}
                  {renderFarmingInsights()}
                </div>
              )}

              {/* Radar Tab */}
              {activeTab === "radar" && (
                <div className="radar-tab">
                  {renderCurrentWeather()}
                  {renderRadarMap()}
                  {renderWeatherAlerts()}
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="weather-stats">
            <div className="stat-card">
              <div className="stat-icon">🌡️</div>
              <div className="stat-content">
                <div className="stat-value">{weatherData.current.temperature}°C</div>
                <div className="stat-label">Current Temp</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💧</div>
              <div className="stat-content">
                <div className="stat-value">{weatherData.current.humidity}%</div>
                <div className="stat-label">Humidity</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💨</div>
              <div className="stat-content">
                <div className="stat-value">{weatherData.current.windSpeed} km/h</div>
                <div className="stat-label">Wind Speed</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👁️</div>
              <div className="stat-content">
                <div className="stat-value">{weatherData.current.visibility} km</div>
                <div className="stat-label">Visibility</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;