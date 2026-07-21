import { useGetCategoriesQuery } from "../../features/categories/categoriesApiSlice.js";

function CategoryFilter({ value, onChange }) {
  const { data, isLoading } = useGetCategoriesQuery();

  return (
    <div>
      <h3 className="font-semibold text-sm text-gray-700 mb-2">Catégories</h3>
      <ul className="space-y-1">
        <li>
          <button
            onClick={() => onChange("")}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition ${
              !value ? "bg-green-700 text-white font-medium" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Toutes
          </button>
        </li>
        {isLoading && <li className="text-sm text-gray-400 px-3">Chargement…</li>}
        {data?.categories.map((cat) => (
          <li key={cat.id}>
            <button
              onClick={() => onChange(cat.id)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition ${
                value === cat.id ? "bg-green-700 text-white font-medium" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {cat.icon ? `${cat.icon} ` : ""}
              {cat.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryFilter;
