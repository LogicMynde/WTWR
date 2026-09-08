import { useMemo } from "react";
import "./Main.css";
import { WeatherCard } from "../WeatherCard/WeatherCard.jsx";
import { ItemsList } from "../ItemsList/ItemsList.jsx";
import { getTemperatureRange } from "../../utils/WeatherAPI.js";

export function Main({ weather, clothingItems, onCardClick }) {
  const currentRange = getTemperatureRange(weather?.temp);

  const visibleItems = useMemo(
    () =>
      clothingItems.filter(
        (item) => item.weather?.toLowerCase() === currentRange,
      ),
    [clothingItems, currentRange]
  );

  return (
    <main className="main">
      <WeatherCard weather={weather} />
      <section className="main__items">
        <p className="main__items-title">You may want to wear:</p>
        <ItemsList items={visibleItems} onCardClick={onCardClick} />
      </section>
    </main>
  );
}
