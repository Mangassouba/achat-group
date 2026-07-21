import { useState } from "react";
import { useGetDeliveriesQuery, useUpdateDeliveryStatusMutation } from "../../features/deliveries/deliveriesApiSlice.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";

const STATUSES = ["UNASSIGNED", "ASSIGNED", "IN_TRANSIT", "DELIVERED", "FAILED"];
const NEXT_STATUSES = ["IN_TRANSIT", "DELIVERED", "FAILED"];

const selectClass =
  "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500";

function MyDeliveries() {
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
  const [updateStatus, { isLoading: saving }] = useUpdateDeliveryStatusMutation();
  const [error, setError] = useState("");

  function handleLimitChange(newLimit) {
    setLimit(newLimit);
    setPage(1);
  }

  async function handleStatusChange(delivery, status) {
    setError("");
    try {
      await updateStatus({ id: delivery.id, status }).unwrap();
    } catch (err) {
      setError(err?.data?.message || "Erreur lors de la mise à jour du statut.");
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Mes livraisons</h1>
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

      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>}

      <div className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-x-auto ${isFetching ? "opacity-60" : ""}`}>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50 text-left text-gray-500 dark:text-gray-400">
            <tr>
              <th className="p-3">Commande</th>
              <th className="p-3">Adresse</th>
              <th className="p-3">Date prévue</th>
              <th className="p-3">Statut</th>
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
            {!isLoading && !data?.deliveries.length && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  Aucune livraison ne vous est assignée pour le moment.
                </td>
              </tr>
            )}
            {data?.deliveries.map((delivery) => (
              <tr key={delivery.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <td className="p-3 font-medium text-gray-900 dark:text-white">{delivery.order?.orderNumber}</td>
                <td className="p-3 text-gray-500 dark:text-gray-400">{delivery.order?.deliveryAddress}</td>
                <td className="p-3 text-gray-500 dark:text-gray-400">
                  {delivery.scheduledDate ? new Date(delivery.scheduledDate).toLocaleDateString("fr-FR") : "-"}
                </td>
                <td className="p-3">
                  <StatusBadge status={delivery.status} type="delivery" />
                </td>
                <td className="p-3">
                  {delivery.status !== "DELIVERED" && (
                    <select
                      disabled={saving}
                      value=""
                      onChange={(e) => e.target.value && handleStatusChange(delivery, e.target.value)}
                      className={selectClass}
                    >
                      <option value="">Changer le statut…</option>
                      {NEXT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  )}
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

export default MyDeliveries;
