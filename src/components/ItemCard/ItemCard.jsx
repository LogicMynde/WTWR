import "./ItemCard.css";

export function ItemCard({ item, onCardClick }) {
  return (
    <li className="item-card">
      <p className="item-card__name">{item.name}</p>
      <img
        className="item-card__image"
        src={item.link}
        alt={item.name}
        onClick={() => onCardClick?.(item)}
      />
    </li>
  );
}
