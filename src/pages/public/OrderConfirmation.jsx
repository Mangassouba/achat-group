import { useLocation, useParams, Link } from "react-router-dom";
import { CheckCircle2, Download } from "lucide-react";
import { useGetOrderQuery } from "../../features/orders/ordersApiSlice.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { downloadOrderReceipt } from "../../utils/generateReceipt.js";
import { formatPrice } from "../../utils/currency.js";

function OrderConfirmation() {
  const { id } = useParams();
  const location = useLocation();
  const preloadedOrder = location.state?.order;

  const { data, isLoading, isError } = useGetOrderQuery(id, { skip: Boolean(preloadedOrder) });
  const order = preloadedOrder || data?.order;

  if (!preloadedOrder && isLoading) {
    return <p className="text-center py-16 text-gray-500">Chargement de la commande…</p>;
  }

  if (!order || (isError && !preloadedOrder)) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600 mb-4">Commande introuvable.</p>
        <Link to="/" className="text-green-700">
          ← Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="w-[90%] max-w-2xl mx-auto py-12">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <CheckCircle2 className="mx-auto text-green-500 mb-4" size={56} />
        <h1 className="text-3xl font-bold mb-2">Commande confirmée !</h1>
        <p className="text-gray-600 mb-6">
          Merci {order.customerName}, votre commande <strong>{order.orderNumber}</strong> a bien été enregistrée.
        </p>

        <div className="flex justify-center mb-6">
          <StatusBadge status={order.status} />
        </div>

        <div className="text-left border rounded-lg divide-y">
          {order.items?.map((item) => (
            <div key={item.id} className="flex justify-between p-3 text-sm">
              <span>
                {item.productName} × {item.quantity}
              </span>
              <span>{formatPrice(item.lineTotal)}</span>
            </div>
          ))}
          <div className="flex justify-between p-3 font-bold">
            <span>Total</span>
            <span className="text-green-700">{formatPrice(order.total)}</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-6">
          {order.fulfillmentMethod === "PICKUP" ? "Retrait sur place" : `Livraison à : ${order.deliveryAddress}`}
        </p>

        <button
          onClick={() => downloadOrderReceipt(order)}
          className="mt-6 inline-flex items-center gap-2 bg-gray-800 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-900 transition"
        >
          <Download size={18} /> Télécharger le reçu
        </button>

        <div>
          <Link to="/produits" className="inline-block mt-6 text-green-700 hover:underline">
            ← Continuer mes achats
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
