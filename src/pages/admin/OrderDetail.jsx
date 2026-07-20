import { useParams, Link } from "react-router-dom";
import { useGetOrderQuery, useUpdateOrderStatusMutation } from "../../features/orders/ordersApiSlice.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";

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
      <Link to="/admin/commandes" className="text-blue-600 text-sm mb-4 inline-block">
        ← Retour aux commandes
      </Link>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold">{order.orderNumber}</h1>
            <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString("fr-FR")}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 text-sm">
          <div>
            <h3 className="font-semibold text-gray-700 mb-1">Client</h3>
            <p>{order.customerName}</p>
            <p>{order.customerPhone}</p>
            {order.customerEmail && <p>{order.customerEmail}</p>}
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 mb-1">Livraison</h3>
            <p>{order.deliveryAddress}</p>
          </div>
        </div>

        <div className="border rounded-lg divide-y mb-6">
          {order.items?.map((item) => (
            <div key={item.id} className="flex justify-between p-3 text-sm">
              <span>
                {item.productName} × {item.quantity}
              </span>
              <span>{Number(item.lineTotal).toFixed(2)}€</span>
            </div>
          ))}
          <div className="flex justify-between p-3 font-bold">
            <span>Total</span>
            <span className="text-blue-600">{Number(order.total).toFixed(2)}€</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700">Changer le statut :</label>
          <select
            value={order.status}
            disabled={updating}
            onChange={(e) => updateStatus({ id: order.id, status: e.target.value })}
            className="border rounded px-3 py-2"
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
