import "./WeatherCard.css";
import sunnyDay from "../../assets/sunny.svg";
import cloudyDay from "../../assets/cloudy.svg";
import rainDay from "../../assets/rain.svg";
import snowDay from "../../assets/snow.svg";
import stormDay from "../../assets/storm.svg";
import fogDay from "../../assets/fog.svg";
import sunnyNight from "../../assets/night_sunny.svg";
import cloudyNight from "../../assets/night_cloudy.svg";
import rainNight from "../../assets/night_rain.svg";
import snowNight from "../../assets/night_snow.svg";
import stormNight from "../../assets/night_storm.svg";
import fogNight from "../../assets/night_fog.svg";
import { getTemperatureRange } from "../../utils/WeatherAPI";

// Day/night artwork keyed by the API's condition values.
const ICONS = {
  clear: { day: sunnyDay, night: sunnyNight, alt: "Clear sky" },
  cloudy: { day: cloudyDay, night: cloudyNight, alt: "Cloudy" },
  rain: { day: rainDay, night: rainNight, alt: "Rain" },
  snow: { day: snowDay, night: snowNight, alt: "Snow" },
  storm: { day: stormDay, night: stormNight, alt: "Storm" },
  fog: { day: fogDay, night: fogNight, alt: "Fog" },
};

function iconForCondition(condition, isDay) {
  const icon = ICONS[condition] ?? ICONS.clear;
  return { src: isDay ? icon.day : icon.night, alt: icon.alt };
}

export function WeatherCard({ weather }) {
  const temp = weather?.temp ?? null;
  const condition = weather?.condition ?? "unknown";
  const timeOfDay = weather?.timeOfDay ?? "day";
  const icon = iconForCondition(condition, weather?.isDay ?? true);

  return (
    <section
      className="weather-card"
      data-temp-range={getTemperatureRange(temp)}
      data-condition={condition}
      data-time={timeOfDay}
    >
      <p className="weather-card__temp">{temp != null ? `${temp}°F` : "—"}</p>
      <img
        className="weather-card__overlay weather-card__icon"
        src={icon.src}
        alt={icon.alt}
      />
    </section>
  );
}
