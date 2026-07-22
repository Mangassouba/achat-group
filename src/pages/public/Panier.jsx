import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Trash2 } from "lucide-react";
import { selectCartItems, selectCartTotal, updateQuantity, removeItem } from "../../features/cart/cartSlice.js";
import QuantityStepper from "../../components/ui/QuantityStepper.jsx";
import { formatPrice } from "../../utils/currency.js";

function Panier() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="w-[90%] max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Mon Panier ({cartItems.length} articles)</h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-gray-600">Votre panier est vide</p>
            <Link to="/produits" className="text-green-700 mt-4 inline-block">
              → Voir les produits
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg p-4 mb-4">
                  <div className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{item.name}</h3>
                      <p className="text-green-700 font-bold">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 mt-3">
                    <QuantityStepper
                      quantity={item.quantity}
                      max={item.stock}
                      onChange={(quantity) => dispatch(updateQuantity({ id: item.id, quantity }))}
                    />
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                      <button
                        onClick={() => dispatch(removeItem(item.id))}
                        className="text-red-500 hover:bg-red-50 p-1.5 rounded"
                        aria-label="Supprimer l'article"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:w-1/3">
              <div className="bg-white rounded-lg p-6 sticky top-20">
                <h2 className="text-xl font-bold mb-4">Total</h2>
                <div className="flex justify-between text-2xl font-bold">
                  <span>Total :</span>
                  <span className="text-green-700">{formatPrice(total)}</span>
                </div>
                <button
                  onClick={() => navigate("/commande")}
                  className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold mt-4 hover:bg-green-800 transition"
                >
                  Commander
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Panier;
