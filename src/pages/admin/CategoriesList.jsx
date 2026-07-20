import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from "../../features/categories/categoriesApiSlice.js";
import SearchBar from "../../components/ui/SearchBar.jsx";

const emptyForm = { name: "", description: "", icon: "" };

function CategoriesList() {
  const { data, isLoading } = useGetCategoriesQuery();
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [search, setSearch] = useState("");
  const filteredCategories = useMemo(() => {
    if (!data?.categories) return [];
    const term = search.trim().toLowerCase();
    if (!term) return data.categories;
    return data.categories.filter((cat) => cat.name.toLowerCase().includes(term));
  }, [data, search]);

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
        <h1 className="text-3xl font-bold">Catégories</h1>
        <button
          onClick={startCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={18} /> Nouvelle catégorie
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold">{editingId ? "Modifier la catégorie" : "Nouvelle catégorie"}</h2>
            <button type="button" onClick={() => setShowForm(false)}>
              <X size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              placeholder="Nom"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="border rounded px-3 py-2"
            />
            <input
              placeholder="Icône (emoji)"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
              className="border rounded px-3 py-2"
            />
            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="border rounded px-3 py-2"
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Enregistrer
          </button>
        </form>
      )}

      <div className="mb-6 max-w-sm">
        <SearchBar value={search} onChange={setSearch} placeholder="Rechercher une catégorie…" />
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="p-3">Nom</th>
              <th className="p-3">Description</th>
              <th className="p-3">Produits</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  Chargement…
                </td>
              </tr>
            )}
            {!isLoading && !filteredCategories.length && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  Aucune catégorie ne correspond à cette recherche.
                </td>
              </tr>
            )}
            {filteredCategories.map((cat) => (
              <tr key={cat.id}>
                <td className="p-3 font-medium">
                  {cat.icon ? `${cat.icon} ` : ""}
                  {cat.name}
                </td>
                <td className="p-3 text-gray-500">{cat.description || "-"}</td>
                <td className="p-3">{cat.products?.length ?? "-"}</td>
                <td className="p-3 flex gap-2">
                  <button onClick={() => startEdit(cat)} className="text-blue-600 hover:underline flex items-center gap-1">
                    <Pencil size={14} /> Modifier
                  </button>
                  <button onClick={() => handleDelete(cat.id)} className="text-red-500 hover:underline flex items-center gap-1">
                    <Trash2 size={14} /> Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CategoriesList;
