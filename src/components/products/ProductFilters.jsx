import { Search } from "lucide-react";

function ProductFilters({
  search,
  setSearch,
  category,
  setCategory,
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4">

      {/* Search */}
      <div className="relative flex-1">

        <Search
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-yellow-300"
        />

      </div>

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border border-gray-200 rounded-xl px-4 py-3 outline-none bg-white"
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Beverages">Beverages</option>
        <option value="Cleaning">Cleaning</option>
        <option value="Personal Care">Personal Care</option>
        <option value="Groceries">Groceries</option>
      </select>

    </div>
  );
}

export default ProductFilters;