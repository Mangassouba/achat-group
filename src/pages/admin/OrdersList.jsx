import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetAllOrdersQuery } from "../../features/orders/ordersApiSlice.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";
import { formatPrice } from "../../utils/currency.js";

const STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

function OrdersList() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const { data, isLoading, isFetching } = useGetAllOrdersQuery({
    page,
    limit,
    status: status || undefined,
    search: search || undefined,
  });

  function handleLimitChange(newLimit) {
    setLimit(newLimit);
    setPage(1);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Commandes</h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <SearchBar
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Rechercher par n° de commande, client, téléphone…"
        />
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
              <th className="p-3">Client</th>
              <th className="p-3">Date</th>
              <th className="p-3">Total</th>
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
            {!isLoading && !data?.orders.length && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">
                  Aucune commande ne correspond à ces critères.
                </td>
              </tr>
            )}
            {data?.orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <td className="p-3 font-medium text-gray-900 dark:text-white">{order.orderNumber}</td>
                <td className="p-3 text-gray-700 dark:text-gray-200">{order.customerName}</td>
                <td className="p-3 text-gray-500 dark:text-gray-400">{new Date(order.createdAt).toLocaleDateString("fr-FR")}</td>
                <td className="p-3 text-gray-700 dark:text-gray-200">{formatPrice(order.total)}</td>
                <td className="p-3">
                  <StatusBadge status={order.status} />
                </td>
                <td className="p-3">
                  <Link to={`/admin/commandes/${order.id}`} className="text-emerald-600 dark:text-emerald-400 hover:underline">
                    Voir
                  </Link>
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
          pageSizeOptions={[15, 25, 50]}
        />
      )}
    </div>
  );
}

export default OrdersList;
