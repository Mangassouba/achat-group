import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useUpdateUserRoleMutation,
  useDeleteUserMutation,
} from "../../features/users/usersApiSlice.js";
import Modal from "../../components/ui/Modal.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";
import Pagination from "../../components/ui/Pagination.jsx";

const ROLES = ["CLIENT", "ADMIN", "LIVREUR"];

const inputClass =
  "w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500";
const labelClass = "block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1";
const selectClass =
  "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500";

const emptyCreateForm = { fullName: "", email: "", phone: "", password: "", role: "CLIENT" };
const emptyEditForm = { fullName: "", email: "", phone: "" };

function UsersList() {
  const [roleFilter, setRoleFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { data, isLoading, isFetching } = useGetUsersQuery({
    role: roleFilter || undefined,
    search: search || undefined,
    page,
    limit,
  });

  function handleLimitChange(newLimit) {
    setLimit(newLimit);
    setPage(1);
  }
  const [createUser, { isLoading: creating }] = useCreateUserMutation();
  const [updateUser, { isLoading: savingEdit }] = useUpdateUserMutation();
  const [updateRole] = useUpdateUserRoleMutation();
  const [deleteUser] = useDeleteUserMutation();

  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState(emptyCreateForm);
  const [createError, setCreateError] = useState("");

  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState(emptyEditForm);
  const [editError, setEditError] = useState("");

  function openCreate() {
    setCreateForm(emptyCreateForm);
    setCreateError("");
    setShowCreate(true);
  }

  async function handleCreate(e) {
    e.preventDefault();
    setCreateError("");
    try {
      await createUser(createForm).unwrap();
      setShowCreate(false);
    } catch (err) {
      setCreateError(err?.data?.message || "Erreur lors de la création.");
    }
  }

  function openEdit(user) {
    setEditingUser(user);
    setEditForm({ fullName: user.fullName, email: user.email, phone: user.phone || "" });
    setEditError("");
  }

  async function handleEdit(e) {
    e.preventDefault();
    setEditError("");
    try {
      await updateUser({ id: editingUser.id, ...editForm }).unwrap();
      setEditingUser(null);
    } catch (err) {
      setEditError(err?.data?.message || "Erreur lors de la modification.");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Supprimer cet utilisateur ?")) return;
    await deleteUser(id);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Utilisateurs</h1>
        <button
          onClick={openCreate}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-500"
        >
          <Plus size={18} /> Nouvel utilisateur
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <SearchBar
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Rechercher par nom ou email…"
        />
        <select
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(1);
          }}
          className={selectClass}
        >
          <option value="">Tous les rôles</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-x-auto ${isFetching ? "opacity-60" : ""}`}>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50 text-left text-gray-500 dark:text-gray-400">
            <tr>
              <th className="p-3">Nom</th>
              <th className="p-3">Email</th>
              <th className="p-3">Téléphone</th>
              <th className="p-3">Rôle</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {isLoading && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  Chargement…
                </td>
              </tr>
            )}
            {!isLoading && !data?.users.length && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  Aucun utilisateur ne correspond à ces critères.
                </td>
              </tr>
            )}
            {data?.users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <td className="p-3 font-medium text-gray-900 dark:text-white">{user.fullName}</td>
                <td className="p-3 text-gray-500 dark:text-gray-400">{user.email}</td>
                <td className="p-3 text-gray-500 dark:text-gray-400">{user.phone || "-"}</td>
                <td className="p-3">
                  <select
                    value={user.role}
                    onChange={(e) => updateRole({ id: user.id, role: e.target.value })}
                    className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-3 flex gap-3">
                  <button onClick={() => openEdit(user)} className="text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1">
                    <Pencil size={14} /> Modifier
                  </button>
                  <button onClick={() => handleDelete(user.id)} className="text-red-600 dark:text-red-400 hover:underline flex items-center gap-1">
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

      {showCreate && (
        <Modal title="Nouvel utilisateur" onClose={() => setShowCreate(false)}>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className={labelClass}>Nom complet</label>
              <input
                value={createForm.fullName}
                onChange={(e) => setCreateForm({ ...createForm, fullName: e.target.value })}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                value={createForm.email}
                onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Téléphone</label>
              <input
                value={createForm.phone}
                onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Mot de passe</label>
              <input
                type="password"
                minLength={6}
                value={createForm.password}
                onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Rôle</label>
              <select
                value={createForm.role}
                onChange={(e) => setCreateForm({ ...createForm, role: e.target.value })}
                className={inputClass}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {createError && <p className="text-red-600 dark:text-red-400 text-sm">{createError}</p>}

            <button
              type="submit"
              disabled={creating}
              className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-500 disabled:opacity-60"
            >
              Créer l'utilisateur
            </button>
          </form>
        </Modal>
      )}

      {editingUser && (
        <Modal title={`Modifier ${editingUser.fullName}`} onClose={() => setEditingUser(null)}>
          <form onSubmit={handleEdit} className="space-y-4">
            <div>
              <label className={labelClass}>Nom complet</label>
              <input
                value={editForm.fullName}
                onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Téléphone</label>
              <input
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                className={inputClass}
              />
            </div>

            {editError && <p className="text-red-600 dark:text-red-400 text-sm">{editError}</p>}

            <button
              type="submit"
              disabled={savingEdit}
              className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-500 disabled:opacity-60"
            >
              Enregistrer
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default UsersList;
