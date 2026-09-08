import { coordinates, API_KEY } from "./constants.js";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const FALLBACK_COORDS = {
  lat: coordinates.latitude,
  lon: coordinates.longitude,
};

// Buckets a Fahrenheit temperature into the ranges used across the app.
export function getTemperatureRange(temp) {
  if (temp == null) return "unknown";
  if (temp >= 86) return "hot";
  if (temp >= 66) return "warm";
  return "cold";
}

const CONDITION_BY_GROUP = {
  2: "storm",
  3: "rain",
  5: "rain",
  6: "snow",
  7: "fog",
};

function conditionFromId(id) {
  if (id === 800) return "clear";
  if (id > 800) return "cloudy";
  return CONDITION_BY_GROUP[Math.floor(id / 100)] || "clear";
}

function getCoordinates() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by this browser."));
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) =>
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          }),
        (error) => reject(new Error(`Geolocation error: ${error.message}`)),
        {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 5 * 60 * 1000,
        },
      );
    }
  });
}

class WeatherAPI {
  constructor({ apiKey = API_KEY, units = "imperial" } = {}) {
    if (!apiKey) {
      throw new Error(
        "Missing OpenWeather API key. Set VITE_WEATHER_API_KEY in .env",
      );
    }
    this.apiKey = apiKey;
    this.units = units;
  }

  async fetchByCoords({ lat, lon }) {
    const url = `${BASE_URL}?lat=${lat}&lon=${lon}&units=${this.units}&appid=${this.apiKey}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`OpenWeather request failed: ${response.status}`);
    }
    return response.json();
  }

  async getCurrentWeather() {
    let coords;
    let usedFallback = false;
    try {
      coords = await getCoordinates();
    } catch {
      coords = FALLBACK_COORDS;
      usedFallback = true;
    }
    const data = await this.fetchByCoords(coords);
    return { ...this.normalize(data), usedFallback };
  }

  normalize(data) {
    const weather = data.weather?.[0] ?? {};
    const id = weather.id ?? 800;
    const sunrise = data.sys?.sunrise ?? 0;
    const sunset = data.sys?.sunset ?? 0;
    const now = data.dt ?? Math.floor(Date.now() / 1000);
    const isDay = now >= sunrise && now < sunset;

    return {
      temp: Math.round(data.main?.temp),
      tempUnit: this.units === "imperial" ? "F" : "C",
      location: data.name,
      condition: conditionFromId(id),
      description: weather.description,
      iconCode: weather.icon,
      isDay,
      timeOfDay: isDay ? "day" : "night",
      raw: data,
    };
  }
}

export default WeatherAPI;
