import "./ItemModal.css";

export function ItemModal({ card, isOpen, onClose }) {
  if (!isOpen || !card) return null;

  return (
    <div className="item-modal" onClick={onClose}>
      <div
        className="item-modal__container"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="item-modal__close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <img className="item-modal__image" src={card.link} alt={card.name} />
        <div className="item-modal__caption">
          <p className="item-modal__name">{card.name}</p>
          {card.weather && (
            <p className="item-modal__weather">Weather: {card.weather}</p>
          )}
        </div>
      </div>
    </div>
  );
}
