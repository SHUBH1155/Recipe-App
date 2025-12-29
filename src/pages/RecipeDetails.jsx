import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMealDetails } from "../api/api";

function RecipeDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    getMealDetails(id).then((res) =>
      setMeal(res.data.meals[0])
    );
  }, [id]);

  if (!meal) return null;

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow mt-6">
      <Link to="/" className="text-blue-600 no-underline">⬅ Back</Link>

      <h1 className="text-3xl font-bold mt-4">{meal.strMeal}</h1>
      <img
        src={meal.strMealThumb}
        className="rounded-xl my-4"
      />

      <h2 className="text-xl font-semibold">Ingredients</h2>
      <ul className="list-disc ml-6">
        {[...Array(20)].map((_, i) => {
          const ing = meal[`strIngredient${i + 1}`];
          const mea = meal[`strMeasure${i + 1}`];
          return ing && <li key={i}>{ing} - {mea}</li>;
        })}
      </ul>

      <p className="mt-4">{meal.strInstructions}</p>

    {meal.strYoutube && (
    <iframe
    className="w-full h-64 mt-4 rounded-xl"
    src={`https://www.youtube.com/embed/${meal.strYoutube.split("v=")[1]}`}
    allowFullScreen
    />
     )}

    </div>
  );
}

export default RecipeDetails;
