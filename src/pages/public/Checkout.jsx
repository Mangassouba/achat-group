import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectCartItems, selectCartTotal, clearCart } from "../../features/cart/cartSlice.js";
import { useCreateOrderMutation } from "../../features/orders/ordersApiSlice.js";
import { formatPrice } from "../../utils/currency.js";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const [createOrder, { isLoading }] = useCreateOrderMutation();
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    fulfillmentMethod: "DELIVERY",
    deliveryAddress: "",
  });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const isDelivery = form.fulfillmentMethod === "DELIVERY";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const { order } = await createOrder({
        ...form,
        deliveryAddress: isDelivery ? form.deliveryAddress : "",
        items: cartItems.map((item) => ({ productId: item.id, quantity: item.quantity })),
      }).unwrap();

      dispatch(clearCart());
      navigate(`/commande/confirmation/${order.id}`, { state: { order } });
    } catch (err) {
      const fieldErrors = err?.data?.details?.fieldErrors;
      const firstFieldError = fieldErrors && Object.values(fieldErrors).flat().find(Boolean);
      setError(firstFieldError || err?.data?.message || "Une erreur est survenue lors de la commande.");
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600 mb-4">Votre panier est vide.</p>
        <Link to="/produits" className="text-green-700">
          → Voir les produits
        </Link>
      </div>
    );
  }

  return (
    <div className="w-[90%] max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Validation de la commande</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <form onSubmit={handleSubmit} className="lg:w-2/3 bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-xl font-bold mb-2">Vos informations</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
            <input
              name="customerPhone"
              value={form.customerPhone}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email (optionnel)</label>
            <input
              type="email"
              name="customerEmail"
              value={form.customerEmail}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Mode de réception</label>
            <div className="grid grid-cols-2 gap-3">
              <label
                className={`flex items-center gap-2 border rounded-lg px-3 py-2 cursor-pointer ${
                  isDelivery ? "border-green-700 bg-green-50" : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="fulfillmentMethod"
                  value="DELIVERY"
                  checked={isDelivery}
                  onChange={handleChange}
                />
                <span>Livraison</span>
              </label>
              <label
                className={`flex items-center gap-2 border rounded-lg px-3 py-2 cursor-pointer ${
                  !isDelivery ? "border-green-700 bg-green-50" : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="fulfillmentMethod"
                  value="PICKUP"
                  checked={!isDelivery}
                  onChange={handleChange}
                />
                <span>Retrait sur place</span>
              </label>
            </div>
          </div>

          {isDelivery && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adresse de livraison</label>
              <textarea
                name="deliveryAddress"
                value={form.deliveryAddress}
                onChange={handleChange}
                required
                minLength={4}
                rows={3}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          )}

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition disabled:opacity-60"
          >
            {isLoading ? "Validation en cours…" : "Confirmer la commande"}
          </button>
        </form>

        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow p-6 sticky top-20">
            <h2 className="text-xl font-bold mb-4">Récapitulatif</h2>
            <ul className="space-y-2 mb-4">
              {cartItems.map((item) => (
                <li key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between text-xl font-bold border-t pt-4">
              <span>Total</span>
              <span className="text-green-700">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
