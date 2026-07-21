import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, ArrowUpDown } from "lucide-react";
import { useGetProductsQuery } from "../../features/products/productsApiSlice.js";
import { useGetCategoriesQuery } from "../../features/categories/categoriesApiSlice.js";
import ProductCard from "../../components/ui/ProductCard.jsx";
import ProductCardSkeleton from "../../components/ui/ProductCardSkeleton.jsx";
import CategoryFilter from "../../components/ui/CategoryFilter.jsx";
import PriceRangeFilter from "../../components/ui/PriceRangeFilter.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";
import Pagination from "../../components/ui/Pagination.jsx";

function Catalogue() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const search = searchParams.get("search") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const sort = searchParams.get("sort") || "recent";
  const page = Number(searchParams.get("page")) || 1;

  const queryParams = useMemo(
    () => ({ search, categoryId, minPrice, maxPrice, sort, page, limit: 12 }),
    [search, categoryId, minPrice, maxPrice, sort, page]
  );

  const { data, isLoading, isFetching } = useGetProductsQuery(queryParams);
  const { data: categoriesData } = useGetCategoriesQuery();

  function updateParams(patch) {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    if (!("page" in patch)) next.delete("page");
    setSearchParams(next);
  }

  function clearAllFilters() {
    setSearchParams({});
  }

  const activeCategory = categoriesData?.categories.find((c) => c.id === categoryId);
  const activeFilters = [
    search && { key: "search", label: `"${search}"`, clear: () => updateParams({ search: "" }) },
    activeCategory && { key: "category", label: activeCategory.name, clear: () => updateParams({ categoryId: "" }) },
    (minPrice || maxPrice) && {
      key: "price",
      label: `${minPrice || "0"} – ${maxPrice || "∞"} MRU`,
      clear: () => updateParams({ minPrice: "", maxPrice: "" }),
    },
  ].filter(Boolean);

  return (
    <div className="w-[90%] max-w-6xl mx-auto py-8">
      <div className="flex items-center justify-between gap-4 mb-1">
        <h1 className="text-3xl font-bold text-gray-900">Catalogue</h1>
        <button
          onClick={() => setFiltersOpen((v) => !v)}
          className="lg:hidden flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <SlidersHorizontal size={16} /> Filtres
        </button>
      </div>
      {!isLoading && data?.meta && (
        <p className="text-sm text-gray-500 mb-6">
          {data.meta.total} produit{data.meta.total > 1 ? "s" : ""} trouvé{data.meta.total > 1 ? "s" : ""}
        </p>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        <aside
          className={`lg:w-1/4 space-y-6 bg-white p-5 rounded-xl shadow-sm border border-gray-100 h-fit lg:sticky lg:top-24 ${
            filtersOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Filtres</h2>
            {activeFilters.length > 0 && (
              <button onClick={clearAllFilters} className="text-xs font-medium text-green-700 hover:underline">
                Tout effacer
              </button>
            )}
          </div>
          <CategoryFilter value={categoryId} onChange={(id) => updateParams({ categoryId: id })} />
          <PriceRangeFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            onChange={({ minPrice: min, maxPrice: max }) => updateParams({ minPrice: min, maxPrice: max })}
          />
          <div>
            <h3 className="font-semibold text-sm text-gray-700 mb-2 flex items-center gap-1.5">
              <ArrowUpDown size={14} /> Trier par
            </h3>
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="recent">Plus récents</option>
              <option value="popular">Popularité</option>
              <option value="price_asc">Prix croissant</option>
              <option value="price_desc">Prix décroissant</option>
            </select>
          </div>
        </aside>

        <div className="lg:w-3/4">
          <div className="mb-4">
            <SearchBar value={search} onChange={(value) => updateParams({ search: value })} />
          </div>

          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {activeFilters.map((f) => (
                <span
                  key={f.key}
                  className="flex items-center gap-1.5 bg-green-50 text-green-800 text-xs font-medium pl-3 pr-1.5 py-1.5 rounded-full"
                >
                  {f.label}
                  <button onClick={f.clear} className="hover:bg-green-100 rounded-full p-0.5" aria-label="Retirer ce filtre">
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : !data?.products.length ? (
            <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-200">
              <p className="text-gray-500 mb-3">Aucun produit ne correspond à ces critères.</p>
              {activeFilters.length > 0 && (
                <button onClick={clearAllFilters} className="text-green-700 font-semibold hover:underline text-sm">
                  Réinitialiser les filtres
                </button>
              )}
            </div>
          ) : (
            <div className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 ${isFetching ? "opacity-60" : ""}`}>
              {data.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {data?.meta && (
            <Pagination
              page={data.meta.page}
              totalPages={data.meta.totalPages}
              onPageChange={(p) => updateParams({ page: String(p) })}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Catalogue;
