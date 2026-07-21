import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useGetProductsQuery, useDeleteProductMutation } from "../../features/products/productsApiSlice.js";
import { useGetCategoriesQuery } from "../../features/categories/categoriesApiSlice.js";
import Pagination from "../../components/ui/Pagination.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";
import ProductFormModal from "./ProductFormModal.jsx";
import { formatPrice } from "../../utils/currency.js";

const selectClass =
  "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500";

function ProductsList() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [sort, setSort] = useState("recent");

  const queryParams = useMemo(
    () => ({ page, limit, search, categoryId, sort }),
    [page, limit, search, categoryId, sort]
  );

  function handleLimitChange(newLimit) {
    setLimit(newLimit);
    setPage(1);
  }

  const { data, isLoading, isFetching } = useGetProductsQuery(queryParams);
  const { data: categoriesData } = useGetCategoriesQuery();
  const [deleteProduct] = useDeleteProductMutation();

  const [modalProduct, setModalProduct] = useState(undefined); // undefined = closed, null = create, object = edit

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  async function handleDelete(id) {
    if (!confirm("Supprimer ce produit ?")) return;
    await deleteProduct(id);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Produits</h1>
        <button
          onClick={() => setModalProduct(null)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-500"
        >
          <Plus size={18} /> Nouveau produit
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <SearchBar value={search} onChange={handleSearchChange} placeholder="Rechercher un produit…" />
        <select
          value={categoryId}
          onChange={(e) => {
            setCategoryId(e.target.value);
            setPage(1);
          }}
          className={selectClass}
        >
          <option value="">Toutes les catégories</option>
          {categoriesData?.categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
          className={selectClass}
        >
          <option value="recent">Plus récents</option>
          <option value="popular">Popularité</option>
          <option value="price_asc">Prix croissant</option>
          <option value="price_desc">Prix décroissant</option>
        </select>
      </div>

      <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-x-auto ${isFetching ? "opacity-60" : ""}`}>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50 text-left text-gray-500 dark:text-gray-400">
            <tr>
              <th className="p-3">Produit</th>
              <th className="p-3">Catégorie</th>
              <th className="p-3">Prix d'achat</th>
              <th className="p-3">Prix</th>
              <th className="p-3">Marge</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Ventes</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {isLoading && (
              <tr>
                <td colSpan={8} className="p-4 text-center text-gray-500">
                  Chargement…
                </td>
              </tr>
            )}
            {!isLoading && !data?.products.length && (
              <tr>
                <td colSpan={8} className="p-4 text-center text-gray-500">
                  Aucun produit ne correspond à ces critères.
                </td>
              </tr>
            )}
            {data?.products.map((product) => {
              const sellPrice = Number(product.discountPrice ?? product.price);
              const costPrice = product.costPrice != null ? Number(product.costPrice) : null;
              const margin = costPrice != null ? sellPrice - costPrice : null;
              const marginPercent = margin != null && sellPrice > 0 ? (margin / sellPrice) * 100 : null;

              return (
                <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={product.images?.[0]?.url || "https://placehold.co/48x48"}
                      alt=""
                      className="w-10 h-10 rounded object-cover"
                    />
                    <span className="font-medium text-gray-900 dark:text-white">{product.name}</span>
                  </td>
                  <td className="p-3 text-gray-500 dark:text-gray-400">{product.category?.name}</td>
                  <td className="p-3 text-gray-700 dark:text-gray-200">
                    {costPrice != null ? formatPrice(costPrice) : "-"}
                  </td>
                  <td className="p-3 text-gray-700 dark:text-gray-200">
                    {formatPrice(sellPrice)}
                    {product.discountPrice != null && (
                      <span className="text-gray-400 dark:text-gray-500 line-through ml-2">{formatPrice(product.price)}</span>
                    )}
                  </td>
                  <td className="p-3">
                    {margin != null ? (
                      <span className={margin >= 0 ? "text-emerald-600 dark:text-emerald-400 font-medium" : "text-red-600 dark:text-red-400 font-medium"}>
                        {formatPrice(margin)} ({marginPercent.toFixed(0)}%)
                      </span>
                    ) : (
                      <span className="text-gray-400 dark:text-gray-500">-</span>
                    )}
                  </td>
                  <td className="p-3">
                    <span
                      className={
                        product.stock <= 0
                          ? "text-red-600 dark:text-red-400 font-semibold"
                          : product.stock <= product.lowStockThreshold
                          ? "text-amber-600 dark:text-amber-400 font-semibold"
                          : "text-gray-700 dark:text-gray-200"
                      }
                    >
                      {product.stock}
                    </span>
                    {product.stock > 0 && product.stock <= product.lowStockThreshold && (
                      <span className="ml-2 text-[11px] font-medium bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400 px-1.5 py-0.5 rounded-full">
                        Faible
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-gray-500 dark:text-gray-400">{product.salesCount}</td>
                  <td className="p-3 flex gap-3">
                    <button
                      onClick={() => setModalProduct(product)}
                      className="text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      <Pencil size={14} /> Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
                    >
                      <Trash2 size={14} /> Supprimer
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {data?.meta && (
        <Pagination
          page={data.meta.page}
          totalPages={data.meta.totalPages}
          onPageChange={setPage}
          pageSize={limit}
          onPageSizeChange={handleLimitChange}
        />
      )}

      {modalProduct !== undefined && (
        <ProductFormModal product={modalProduct} onClose={() => setModalProduct(undefined)} />
      )}
    </div>
  );
}

export default ProductsList;
