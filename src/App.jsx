import { useState } from 'react';
import axios from 'axios';
import { WiThermometer, WiHumidity, WiStrongWind } from 'react-icons/wi';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const API_KEY = '9ec8627140ca955042efcfa4235a2b07'; // 👈 reemplázala con tu clave real

  const getWeather = async () => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`;
      const response = await axios.get(url);
      setWeather(response.data);
      setError('');
    } catch (err) {
      setError('City not found. try again.');
      setWeather(null);
    }
  };

  return (
    <div className="app-container">
      <h1>🌤️ Weather App</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p>{weather.weather[0].description}</p>
          <div className="details">
            <p><WiHumidity /> Humedad: {weather.main.humidity}%</p>
            <p><WiThermometer /> Sensación: {Math.round(weather.main.feels_like)}°C</p>
            <p><WiStrongWind /> Viento: {weather.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
