import { useEffect, useState } from "react";
import { searchMeals, getCategories, filterByCategory } from "../api/api";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";
import { useFavorites } from "../context/FavoritesContext";

function Home() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [filteredMeals, setFilteredMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("");
  const [loading, setLoading] = useState(false);

  const { addFavorite } = useFavorites();

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data.categories))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);

    if (selectedCat) {
      filterByCategory(selectedCat)
        .then((res) => {
          setMeals(res.data.meals || []);
          setLoading(false);
        })
        .catch(() => {
          setMeals([]);
          setLoading(false);
        });
    } else {

      searchMeals(query)
        .then((res) => {
          setMeals(res.data.meals || []);
          setLoading(false);
        })
        .catch(() => {
          setMeals([]);
          setLoading(false);
        });
    }
  }, [query, selectedCat]);

  useEffect(() => {
    const lower = query.toLowerCase();

    setFilteredMeals(
      meals.filter(
        (m) =>
          m.strMeal.toLowerCase().includes(lower) ||
          m.strCategory?.toLowerCase().includes(lower) ||
          m.strArea?.toLowerCase().includes(lower)
      )
    );
  }, [meals, query]);

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row gap-4">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter
          categories={categories}
          value={selectedCat}
          onChange={setSelectedCat}
        />
      </div>

      {loading && <Loader />}

      {!loading && filteredMeals.length === 0 && (
        <p className="text-center text-xl mt-10">😔 No recipes found</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-[4px] m-[4px] mt-6">
        {filteredMeals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} onFav={addFavorite} />
        ))}
      </div>
    </div>
  );
}

export default Home;
