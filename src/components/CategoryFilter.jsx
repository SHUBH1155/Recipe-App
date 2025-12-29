function CategoryFilter({ categories, value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="p-3 rounded-lg shadow bg-white"
    >
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat.idCategory} value={cat.strCategory}>
          {cat.strCategory}
        </option>
      ))}
    </select>
  );
}

export default CategoryFilter;
