import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="p-4">
      <button
        onClick={() => window.history.back()}
        className="bg-yellow-200 text-blue-600 p-[3px] m-[3px] rounded font-semibold"
      >
        ⬅ Back
      </button>

      <h2 className="text-3xl font-bold mt-4 mb-6 text-center">
        ❤️ Your Favorites
      </h2>

      {favorites.length === 0 && (
        <p className="text-center text-xl text-gray-600">
          😔 No favorites added yet
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-[4px] mx-[4px]">
        {favorites.map((meal) => (
          <div key={meal.idMeal} className="bg-white rounded-2xl shadow-lg p-3">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-48 object-cover rounded-xl"
            />

            <h3 className="font-bold mt-2">{meal.strMeal}</h3>

            <Link
              to={`/recipe/${meal.idMeal}`}
              className="block text-center bg-blue-600 text-white mt-3 p-2 rounded no-underline"
            >
              View
            </Link>

            <button
              onClick={() => removeFavorite(meal.idMeal)}
              className="w-full bg-red-500 text-white mt-3 p-3 rounded"
            >
              ❌ Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
