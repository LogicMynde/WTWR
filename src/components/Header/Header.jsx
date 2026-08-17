import "./Header.css";
import { useState } from "react";

export function Header({ location, user, onAddClothesClick, onProfileClick }) {
  const [isMobileMenuOpened, setIsMobileMenuOpened] = useState(false);

  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });

  function toggleMobileMenu() {
    setIsMobileMenuOpened((previousState) => !previousState);
  }

  function handleAddClothesClick() {
    setIsMobileMenuOpened(false);
    onAddClothesClick();
  }

  function handleProfileClick() {
    setIsMobileMenuOpened(false);
    onProfileClick();
  }

  return (
    <header className="header">
      <div className="header__info">
        <h1 className="header__title">wtwr</h1>
        <p className="header__date">
          {currentDate}, <span className="header__location">{location}</span>
        </p>
      </div>

      <button
        type="button"
        className="header__menu-button"
        onClick={toggleMobileMenu}
        aria-label="Open menu"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 6h18M3 12h18M3 18h18"
            stroke="black"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div
        className={`header__user ${
          isMobileMenuOpened ? "header__user_opened" : ""
        }`}
      >
        <button
          type="button"
          className="header__close-button"
          onClick={toggleMobileMenu}
          aria-label="Close menu"
        >
          ×
        </button>
        <button
          type="button"
          className="header__cloth-button"
          onClick={handleAddClothesClick}
        >
          + Add clothes
        </button>
        <button
          type="button"
          className="header__profile-button"
          onClick={handleProfileClick}
          aria-label="Change profile data"
        >
          <p className="header__user-name">{user.name}</p>
          <img
            className="header__user-image"
            src={user.avatarUrl}
            alt="User profile"
          />
        </button>
      </div>
    </header>
  );
}
