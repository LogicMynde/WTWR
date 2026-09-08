import tShirtImage from "../assets/T-Shirt.jpg";
import shortsImage from "../assets/Shorts.jpg";
import capImage from "../assets/Cap.jpg";
import sneakersImage from "../assets/Sneakers.jpg";

export const defaultClothingItems = [
  { _id: 1, name: "T-shirt", weather: "hot", link: tShirtImage },
  { _id: 2, name: "Shorts", weather: "hot", link: shortsImage },
  { _id: 3, name: "Cap", weather: "warm", link: capImage },
  { _id: 4, name: "Sneakers", weather: "cold", link: sneakersImage },
];

// Used when the user denies/lacks geolocation: Manhattan, New York City.
export const coordinates = { latitude: 40.7831, longitude: -73.9712 };

export const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
