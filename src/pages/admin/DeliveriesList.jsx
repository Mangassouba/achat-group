import { useState } from "react";
import { Pencil } from "lucide-react";
import { useGetDeliveriesQuery, useUpdateDeliveryMutation } from "../../features/deliveries/deliveriesApiSlice.js";
import { useGetUsersQuery } from "../../features/users/usersApiSlice.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import Modal from "../../components/ui/Modal.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";
import Pagination from "../../components/ui/Pagination.jsx";

const STATUSES = ["UNASSIGNED", "ASSIGNED", "IN_TRANSIT", "DELIVERED", "FAILED"];

const inputClass =
  "w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500";
const labelClass = "block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1";
const selectClass =
  "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500";

function toDateInputValue(isoString) {
  if (!isoString) return "";
  return new Date(isoString).toISOString().slice(0, 10);
}

function DeliveriesList() {
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { data, isLoading, isFetching } = useGetDeliveriesQuery({
    status: statusFilter || undefined,
    search: search || undefined,
    page,
    limit,
  });
  const { data: livreursData } = useGetUsersQuery({ role: "LIVREUR" });
  const [updateDelivery, { isLoading: saving }] = useUpdateDeliveryMutation();

  function handleLimitChange(newLimit) {
    setLimit(newLimit);
    setPage(1);
  }

  const [editingDelivery, setEditingDelivery] = useState(null);
  const [form, setForm] = useState({ assignedToId: "", status: "UNASSIGNED", scheduledDate: "", notes: "" });
  const [error, setError] = useState("");

  function openEdit(delivery) {
    setEditingDelivery(delivery);
    setForm({
      assignedToId: delivery.assignedToId || "",
      status: delivery.status,
      scheduledDate: toDateInputValue(delivery.scheduledDate),
      notes: delivery.notes || "",
    });
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await updateDelivery({
        id: editingDelivery.id,
        assignedToId: form.assignedToId || null,
        status: form.status,
        scheduledDate: form.scheduledDate ? new Date(form.scheduledDate).toISOString() : null,
        notes: form.notes || null,
      }).unwrap();
      setEditingDelivery(null);
    } catch (err) {
      setError(err?.data?.message || "Erreur lors de la mise à jour.");
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Livraisons</h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <SearchBar
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Rechercher par n° de commande, client…"
        />
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className={selectClass}
        >
          <option value="">Tous les statuts</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-x-auto ${isFetching ? "opacity-60" : ""}`}>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50 text-left text-gray-500 dark:text-gray-400">
            <tr>
              <th className="p-3">Commande</th>
              <th className="p-3">Adresse</th>
              <th className="p-3">Livreur</th>
              <th className="p-3">Date prévue</th>
              <th className="p-3">Statut</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {isLoading && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">
                  Chargement…
                </td>
              </tr>
            )}
            {!isLoading && !data?.deliveries.length && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">
                  Aucune livraison ne correspond à ces critères.
                </td>
              </tr>
            )}
            {data?.deliveries.map((delivery) => (
              <tr key={delivery.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <td className="p-3 font-medium text-gray-900 dark:text-white">{delivery.order?.orderNumber}</td>
                <td className="p-3 text-gray-500 dark:text-gray-400">{delivery.order?.deliveryAddress}</td>
                <td className="p-3 text-gray-700 dark:text-gray-200">{delivery.assignedTo?.fullName || "-"}</td>
                <td className="p-3 text-gray-500 dark:text-gray-400">
                  {delivery.scheduledDate ? new Date(delivery.scheduledDate).toLocaleDateString("fr-FR") : "-"}
                </td>
                <td className="p-3">
                  <StatusBadge status={delivery.status} type="delivery" />
                </td>
                <td className="p-3">
                  <button onClick={() => openEdit(delivery)} className="text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1">
                    <Pencil size={14} /> Détails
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

      {editingDelivery && (
        <Modal title={`Livraison — ${editingDelivery.order?.orderNumber}`} onClose={() => setEditingDelivery(null)}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-gray-500">{editingDelivery.order?.deliveryAddress}</p>

            <div>
              <label className={labelClass}>Livreur assigné</label>
              <select value={form.assignedToId} onChange={(e) => setForm({ ...form, assignedToId: e.target.value })} className={inputClass}>
                <option value="">Non assigné</option>
                {livreursData?.users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Statut</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputClass}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {form.status === "DELIVERED" && (
                <p className="text-xs text-gray-500 mt-1">
                  La commande associée sera automatiquement marquée comme "Livrée".
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Date prévue</label>
              <input
                type="date"
                value={form.scheduledDate}
                onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Notes</label>
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} className={inputClass} />
            </div>

            {error && <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={saving}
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

export default DeliveriesList;
