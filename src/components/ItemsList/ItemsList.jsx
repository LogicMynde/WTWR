import "./ItemsList.css";
import { ItemCard } from "../ItemCard/ItemCard.jsx";

export function ItemsList({ items, onCardClick }) {
  return (
    <ul className="items-list">
      {items.map((item) => (
        <ItemCard
          key={item._id ?? item.name}
          item={item}
          onCardClick={onCardClick}
        />
      ))}
    </ul>
  );
}
