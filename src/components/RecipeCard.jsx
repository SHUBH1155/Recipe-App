import { Link } from "react-router-dom";

function RecipeCard({ meal, onFav }) {
  return (
    <div
      className="bg-white/70 backdrop-blur rounded-2xl shadow-lg
      transition duration-300 hover:shadow-2xl hover:ring-2
      hover:ring-green-400 p-3"
    >
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="rounded-xl h-48 w-full object-cover"
      />

      <h3 className="font-bold mt-2">{meal.strMeal}</h3>
      <p className="text-sm text-gray-600">{meal.strCategory}</p>

      <div className="flex justify-between items-center mt-3">
        <Link
          to={`/recipe/${meal.idMeal}`}
          className="bg-blue-600 no-underline text-white
          p-2 rounded-full hover:bg-blue-700 transition"
        >
          View
        </Link>

        <button
          onClick={() => onFav(meal)}
          className="bg-green-600 text-white
          p-2 rounded-full hover:bg-green-700 transition"
        >
          ❤️
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;
