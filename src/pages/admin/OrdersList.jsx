import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetAllOrdersQuery } from "../../features/orders/ordersApiSlice.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";

const STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

function OrdersList() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const { data, isLoading, isFetching } = useGetAllOrdersQuery({
    page,
    limit: 15,
    status: status || undefined,
    search: search || undefined,
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Commandes</h1>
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
          className="border rounded px-3 py-2"
        >
          <option value="">Tous les statuts</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className={`bg-white rounded-lg shadow overflow-x-auto ${isFetching ? "opacity-60" : ""}`}>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="p-3">Commande</th>
              <th className="p-3">Client</th>
              <th className="p-3">Date</th>
              <th className="p-3">Total</th>
              <th className="p-3">Statut</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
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
              <tr key={order.id}>
                <td className="p-3 font-medium">{order.orderNumber}</td>
                <td className="p-3">{order.customerName}</td>
                <td className="p-3 text-gray-500">{new Date(order.createdAt).toLocaleDateString("fr-FR")}</td>
                <td className="p-3">{Number(order.total).toFixed(2)}€</td>
                <td className="p-3">
                  <StatusBadge status={order.status} />
                </td>
                <td className="p-3">
                  <Link to={`/admin/commandes/${order.id}`} className="text-blue-600 hover:underline">
                    Voir
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data?.meta && <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onPageChange={setPage} />}
    </div>
  );
}

export default OrdersList;
