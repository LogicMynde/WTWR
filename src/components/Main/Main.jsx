import "./Main.css";
import { WeatherCard } from "../WeatherCard/WeatherCard.jsx";
import { ItemsList } from "../ItemsList/ItemsList.jsx";

export function Main({ weather, clothingItems, onCardClick }) {
  return (
    <main className="main">
      <WeatherCard weather={weather} />
      <section className="main__items">
        <p className="main__items-title">You may want to wear:</p>
        <ItemsList items={clothingItems} onCardClick={onCardClick} />
      </section>
    </main>
  );
}
