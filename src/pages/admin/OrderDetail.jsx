import { useParams, Link } from "react-router-dom";
import { useGetOrderQuery, useUpdateOrderStatusMutation } from "../../features/orders/ordersApiSlice.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { formatPrice } from "../../utils/currency.js";

const STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

function OrderDetail() {
  const { id } = useParams();
  const { data, isLoading } = useGetOrderQuery(id);
  const [updateStatus, { isLoading: updating }] = useUpdateOrderStatusMutation();

  if (isLoading) return <p className="text-gray-500">Chargement…</p>;
  if (!data?.order) return <p className="text-gray-500">Commande introuvable.</p>;

  const { order } = data;

  return (
    <div className="max-w-3xl">
      <Link to="/admin/commandes" className="text-emerald-600 dark:text-emerald-400 text-sm mb-4 inline-block">
        ← Retour aux commandes
      </Link>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{order.orderNumber}</h1>
            <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString("fr-FR")}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 text-sm">
          <div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Client</h3>
            <p className="text-gray-500 dark:text-gray-400">{order.customerName}</p>
            <p className="text-gray-500 dark:text-gray-400">{order.customerPhone}</p>
            {order.customerEmail && <p className="text-gray-500 dark:text-gray-400">{order.customerEmail}</p>}
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">
              {order.fulfillmentMethod === "PICKUP" ? "Retrait" : "Livraison"}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              {order.fulfillmentMethod === "PICKUP" ? "Retrait sur place" : order.deliveryAddress}
            </p>
          </div>
        </div>

        <div className="border border-gray-200 dark:border-gray-800 rounded-lg divide-y divide-gray-200 dark:divide-gray-800 mb-6">
          {order.items?.map((item) => (
            <div key={item.id} className="flex justify-between p-3 text-sm text-gray-700 dark:text-gray-300">
              <span>
                {item.productName} × {item.quantity}
              </span>
              <span>{formatPrice(item.lineTotal)}</span>
            </div>
          ))}
          <div className="flex justify-between p-3 font-bold text-gray-900 dark:text-white">
            <span>Total</span>
            <span className="text-emerald-600 dark:text-emerald-400">{formatPrice(order.total)}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Changer le statut :</label>
          <select
            value={order.status}
            disabled={updating}
            onChange={(e) => updateStatus({ id: order.id, status: e.target.value })}
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default OrderDetail;
