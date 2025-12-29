function SearchBar({ value, onChange }) {
  return (
    <div className="w-full flex justify-center">
      <input
        type="text"
        className="
          w-full
          md:w-1/2
          p-3
          rounded-xl
          shadow
          bg-white/90
          placeholder-gray-500
          focus:outline-none
          focus:ring-2
          focus:ring-blue-400
          transition
          duration-200
          ease-in-out
        "
        placeholder="🔍 Search recipes..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoFocus
      />
    </div>
  );
}

export default SearchBar;
