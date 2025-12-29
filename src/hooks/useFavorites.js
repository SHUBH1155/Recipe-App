import { useState, useEffect } from "react";

export default function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(JSON.parse(localStorage.getItem("fav")) || []);
  }, []);

  const addFavorite = (meal) => {
    if (favorites.find((f) => f.idMeal === meal.idMeal)) return;
    const updated = [...favorites, meal];
    setFavorites(updated);
    localStorage.setItem("fav", JSON.stringify(updated));
  };

  const removeFavorite = (id) => {
    const updated = favorites.filter((m) => m.idMeal !== id);
    setFavorites(updated);
    localStorage.setItem("fav", JSON.stringify(updated));
  };

  return { favorites, addFavorite, removeFavorite };
}
