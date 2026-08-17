# WTWR (What to Wear?)

WTWR is a React application that helps you decide what to wear based on the
current weather. It reads your location (with a New York City fallback), fetches
live weather data from the OpenWeather API, and shows you a filtered set of
clothing cards that match the day's temperature — hot, warm, or cold.

## Functionality

- Fetches the current weather once on load, using the browser's Geolocation API
  with a graceful fallback to fixed coordinates.
- Displays a weather card with the current temperature in Fahrenheit and
  day/night condition artwork (clear, cloudy, rain, snow, storm, fog).
- Shows clothing item cards filtered by the current temperature range.
- Clicking a card opens a preview modal (`ItemModal`) with the item's image,
  name, and weather type.
- "+ Add clothes" opens a reusable form modal (`ModalWithForm`) where you can
  add a new garment with a name, image URL, and weather type.
- Fully responsive layout: the card grid collapses from four columns down to
  one, modals adapt to small screens, and on mobile the header controls move
  into a hamburger-menu overlay.

## Technologies and techniques

- **React 19** with functional components and hooks (`useState`, `useEffect`)
- **Vite** for development and production builds
- **OpenWeather API** for live weather data, with the key stored in a Vite
  environment variable (`VITE_WEATHER_API_KEY`)
- **BEM** naming for CSS classes, one stylesheet per component
- **CSS Grid / Flexbox** with media queries for responsive design
- **normalize.css** and the Cabinet Grotesk font family (self-hosted)

## Running the project

1. Copy `.env.example` to `.env` and set `VITE_WEATHER_API_KEY` to your
   OpenWeather API key.
2. Install dependencies and start the dev server:

   ```bash
   npm install
   npm run dev
   ```

3. Build for production with `npm run build`.
