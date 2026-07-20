import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from "../../features/categories/categoriesApiSlice.js";
import SearchBar from "../../components/ui/SearchBar.jsx";
import Pagination from "../../components/ui/Pagination.jsx";

const inputClass =
  "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500";

const emptyForm = { name: "", description: "", icon: "" };

function CategoriesList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { data, isLoading, isFetching } = useGetCategoriesQuery({ search: search || undefined, page, limit });
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  function handleLimitChange(newLimit) {
    setLimit(newLimit);
    setPage(1);
  }

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  function startCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError("");
  }

  function startEdit(category) {
    setEditingId(category.id);
    setForm({ name: category.name, description: category.description || "", icon: category.icon || "" });
    setShowForm(true);
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await updateCategory({ id: editingId, ...form }).unwrap();
      } else {
        await createCategory(form).unwrap();
      }
      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
    } catch (err) {
      setError(err?.data?.message || "Erreur lors de l'enregistrement.");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Supprimer cette catégorie ?")) return;
    await deleteCategory(id);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Catégories</h1>
        <button
          onClick={startCreate}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-500"
        >
          <Plus size={18} /> Nouvelle catégorie
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 mb-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-gray-900 dark:text-white">{editingId ? "Modifier la catégorie" : "Nouvelle catégorie"}</h2>
            <button type="button" onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-300">
              <X size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              placeholder="Nom"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className={inputClass}
            />
            <input
              placeholder="Icône (emoji)"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
              className={inputClass}
            />
            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className={inputClass}
            />
          </div>
          {error && <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>}
          <button type="submit" className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-500">
            Enregistrer
          </button>
        </form>
      )}

      <div className="mb-6 max-w-sm">
        <SearchBar
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Rechercher une catégorie…"
        />
      </div>

      <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-x-auto ${isFetching ? "opacity-60" : ""}`}>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50 text-left text-gray-500 dark:text-gray-400">
            <tr>
              <th className="p-3">Nom</th>
              <th className="p-3">Description</th>
              <th className="p-3">Produits</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {isLoading && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  Chargement…
                </td>
              </tr>
            )}
            {!isLoading && !data?.categories.length && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  Aucune catégorie ne correspond à cette recherche.
                </td>
              </tr>
            )}
            {data?.categories.map((cat) => (
              <tr key={cat.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <td className="p-3 font-medium text-gray-900 dark:text-white">
                  {cat.icon ? `${cat.icon} ` : ""}
                  {cat.name}
                </td>
                <td className="p-3 text-gray-500 dark:text-gray-400">{cat.description || "-"}</td>
                <td className="p-3 text-gray-500 dark:text-gray-400">{cat.products?.length ?? "-"}</td>
                <td className="p-3 flex gap-3">
                  <button onClick={() => startEdit(cat)} className="text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1">
                    <Pencil size={14} /> Modifier
                  </button>
                  <button onClick={() => handleDelete(cat.id)} className="text-red-600 dark:text-red-400 hover:underline flex items-center gap-1">
                    <Trash2 size={14} /> Supprimer
                  </button>
                </td>
              </tr>
            ))}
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
    </div>
  );
}

export default CategoriesList;
