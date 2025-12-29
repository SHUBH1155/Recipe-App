import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const fav = JSON.parse(localStorage.getItem("fav")) || [];
    setFavorites(fav);
  }, []);

  const addFavorite = (meal) => {
    if (favorites.some(f => f.idMeal === meal.idMeal)) return;

    const updated = [...favorites, meal];
    setFavorites(updated);
    localStorage.setItem("fav", JSON.stringify(updated));
  };

  const removeFavorite = (idMeal) => {
    const updated = favorites.filter(f => f.idMeal !== idMeal);
    setFavorites(updated);
    localStorage.setItem("fav", JSON.stringify(updated));
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
