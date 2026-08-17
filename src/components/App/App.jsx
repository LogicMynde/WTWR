import "./App.css";
import { useEffect, useState } from "react";
import { Header } from "../Header/Header.jsx";
import { Main } from "../Main/Main.jsx";
import { Footer } from "../Footer/Footer.jsx";
import { ModalWithForm } from "../ModalWithForm/ModalWithForm.jsx";
import { ItemModal } from "../ItemModal/ItemModal.jsx";
import WeatherAPI from "../../utils/WeatherAPI";
import { defaultClothingItems } from "../../utils/constants.js";

export default function App() {
  const [currentUser, setCurrentUser] = useState({
    name: "Eric Gamaliel",
    avatarUrl: "https://placehold.co/400",
  });

  const [weather, setWeather] = useState(null);
  const [clothingItems, setClothingItems] = useState(defaultClothingItems);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);

  const [garmentName, setGarmentName] = useState("");
  const [garmentImageUrl, setGarmentImageUrl] = useState("");
  const [garmentWeather, setGarmentWeather] = useState("");

  const [profileName, setProfileName] = useState("");
  const [profileAvatarUrl, setProfileAvatarUrl] = useState("");

  useEffect(() => {
    const api = new WeatherAPI();
    api
      .getCurrentWeather()
      .then(setWeather)
      .catch((err) => console.error("Failed to load weather:", err));
  }, []);

  function openAddGarmentModal() {
    setActiveModal("add-garment");
  }

  function openEditProfileModal() {
    // Prefill the form with what the user currently has.
    setProfileName(currentUser.name);
    setProfileAvatarUrl(currentUser.avatarUrl);
    setActiveModal("edit-profile");
  }

  function openItemModal(card) {
    setSelectedCard(card);
    setActiveModal("preview");
  }

  function closeActiveModal() {
    setActiveModal("");
  }

  function handleAddGarmentSubmit(event) {
    event.preventDefault();
    setClothingItems((previousItems) => [
      {
        name: garmentName,
        link: garmentImageUrl,
        weather: garmentWeather,
        _id: Date.now(),
      },
      ...previousItems,
    ]);
    setGarmentName("");
    setGarmentImageUrl("");
    setGarmentWeather("");
    closeActiveModal();
  }

  function handleEditProfileSubmit(event) {
    event.preventDefault();
    setCurrentUser({ name: profileName, avatarUrl: profileAvatarUrl });
    closeActiveModal();
  }

  return (
    <div className="page">
      <div className="page__content">
        <Header
          location={weather?.location ?? "Loading…"}
          user={currentUser}
          onAddClothesClick={openAddGarmentModal}
          onProfileClick={openEditProfileModal}
        />
        <Main
          weather={weather}
          clothingItems={clothingItems}
          onCardClick={openItemModal}
        />
        <Footer />

        <ModalWithForm
          title="New garment"
          buttonText="Add garment"
          isOpen={activeModal === "add-garment"}
          onClose={closeActiveModal}
          onSubmit={handleAddGarmentSubmit}
        >
          <label className="modal__label">
            Name
            <input
              className="modal__input"
              type="text"
              name="name"
              placeholder="Name"
              minLength="1"
              maxLength="30"
              required
              value={garmentName}
              onChange={(e) => setGarmentName(e.target.value)}
            />
          </label>
          <label className="modal__label">
            Image
            <input
              className="modal__input"
              type="url"
              name="link"
              placeholder="Image URL"
              required
              value={garmentImageUrl}
              onChange={(e) => setGarmentImageUrl(e.target.value)}
            />
          </label>
          <fieldset className="modal__fieldset">
            <legend className="modal__legend">Select the weather type:</legend>
            <label className="modal__radio-label">
              <input
                className="modal__radio"
                type="radio"
                name="weather"
                value="hot"
                checked={garmentWeather === "hot"}
                onChange={(e) => setGarmentWeather(e.target.value)}
              />
              Hot
            </label>
            <label className="modal__radio-label">
              <input
                className="modal__radio"
                type="radio"
                name="weather"
                value="warm"
                checked={garmentWeather === "warm"}
                onChange={(e) => setGarmentWeather(e.target.value)}
              />
              Warm
            </label>
            <label className="modal__radio-label">
              <input
                className="modal__radio"
                type="radio"
                name="weather"
                value="cold"
                checked={garmentWeather === "cold"}
                onChange={(e) => setGarmentWeather(e.target.value)}
              />
              Cold
            </label>
          </fieldset>
        </ModalWithForm>

        <ModalWithForm
          title="Change profile data"
          buttonText="Save changes"
          isOpen={activeModal === "edit-profile"}
          onClose={closeActiveModal}
          onSubmit={handleEditProfileSubmit}
        >
          <label className="modal__label">
            Name
            <input
              className="modal__input"
              type="text"
              name="profile-name"
              placeholder="Name"
              minLength="1"
              maxLength="30"
              required
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
            />
          </label>
          <label className="modal__label">
            Avatar
            <input
              className="modal__input"
              type="url"
              name="profile-avatar"
              placeholder="Avatar URL"
              required
              value={profileAvatarUrl}
              onChange={(e) => setProfileAvatarUrl(e.target.value)}
            />
          </label>
        </ModalWithForm>

        <ItemModal
          card={selectedCard}
          isOpen={activeModal === "preview"}
          onClose={closeActiveModal}
        />
      </div>
    </div>
  );
}
