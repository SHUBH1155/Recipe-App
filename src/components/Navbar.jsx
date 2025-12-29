import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function Navbar() {
  const { favorites } = useFavorites();

  return (
    <nav
      className="flex flex-col md:flex-row
      justify-between items-center
      px-4 py-3 gap-3
      bg-gradient-to-r from-green-600 via-yellow-400 to-blue-500
      text-white shadow-xl sticky top-0 z-50"
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-3 no-underline">
        <span className="text-5xl md:text-7xl">🍽</span>
        <span className="text-3xl md:text-6xl font-extrabold text-yellow-300">
          Recipe World
        </span>
      </Link>

      {/* Favorites */}
      <Link
        to="/favorites"
        className="bg-white text-black px-4 py-2 rounded-full
        font-semibold shadow no-underline"
      >
        ❤️ Favorites ({favorites.length})
      </Link>
    </nav>
  );
}

export default Navbar;
