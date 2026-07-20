import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { useGetMyOrdersQuery } from "../../features/orders/ordersApiSlice.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { downloadOrderReceipt } from "../../utils/generateReceipt.js";

function OrderHistory() {
  const { data, isLoading } = useGetMyOrdersQuery();

  return (
    <div className="w-[90%] max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Mes commandes</h1>

      {isLoading ? (
        <p className="text-gray-500">Chargement…</p>
      ) : !data?.orders.length ? (
        <div className="bg-white rounded-lg p-12 text-center">
          <p className="text-gray-600">Vous n'avez pas encore passé de commande.</p>
          <Link to="/produits" className="text-blue-600 mt-4 inline-block">
            → Voir les produits
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {data.orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow p-4">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="font-semibold">{order.orderNumber}</p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString("fr-FR")}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>
              <ul className="text-sm text-gray-600 mb-2">
                {order.items?.map((item) => (
                  <li key={item.id}>
                    {item.productName} × {item.quantity}
                  </li>
                ))}
              </ul>
              <div className="flex justify-between items-center border-t pt-2">
                <span className="text-sm text-gray-500">
                  Livraison : {order.delivery ? <StatusBadge status={order.delivery.status} type="delivery" /> : "-"}
                </span>
                <span className="font-bold text-blue-600">{Number(order.total).toFixed(2)}€</span>
              </div>
              <button
                onClick={() => downloadOrderReceipt(order)}
                className="mt-3 flex items-center gap-2 text-sm text-blue-600 hover:underline"
              >
                <Download size={14} /> Télécharger le reçu
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderHistory;
