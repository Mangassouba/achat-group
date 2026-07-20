import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useGetProductsQuery } from "../../features/products/productsApiSlice.js";
import ProductCard from "../../components/ui/ProductCard.jsx";
import CategoryFilter from "../../components/ui/CategoryFilter.jsx";
import PriceRangeFilter from "../../components/ui/PriceRangeFilter.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";
import Pagination from "../../components/ui/Pagination.jsx";

function Catalogue() {
  const [searchParams, setSearchParams] = useSearchParams();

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

  function updateParams(patch) {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    if (!("page" in patch)) next.delete("page");
    setSearchParams(next);
  }

  return (
    <div className="w-[90%] max-w-6xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Catalogue</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-1/4 space-y-6 bg-white p-4 rounded-lg shadow h-fit">
          <CategoryFilter value={categoryId} onChange={(id) => updateParams({ categoryId: id })} />
          <PriceRangeFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            onChange={({ minPrice: min, maxPrice: max }) => updateParams({ minPrice: min, maxPrice: max })}
          />
          <div>
            <h3 className="font-semibold mb-2">Trier par</h3>
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className="w-full border rounded px-2 py-1"
            >
              <option value="recent">Plus récents</option>
              <option value="popular">Popularité</option>
              <option value="price_asc">Prix croissant</option>
              <option value="price_desc">Prix décroissant</option>
            </select>
          </div>
        </aside>

        <div className="lg:w-3/4">
          <div className="mb-6">
            <SearchBar value={search} onChange={(value) => updateParams({ search: value })} />
          </div>

          {isLoading ? (
            <p className="text-center text-gray-500 py-12">Chargement…</p>
          ) : !data?.products.length ? (
            <p className="text-center text-gray-500 py-12">Aucun produit ne correspond à ces critères.</p>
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
