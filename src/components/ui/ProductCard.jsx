import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ShoppingCart } from "lucide-react";
import { addItem, selectCartItems } from "../../features/cart/cartSlice.js";
import { formatPrice } from "../../utils/currency.js";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const [warning, setWarning] = useState("");
  const image = product.images?.[0]?.url || "https://placehold.co/400x400?text=Produit";
  const price = Number(product.discountPrice ?? product.price);
  const hasDiscount = product.discountPrice != null;
  const discountPercent = hasDiscount ? Math.round((1 - price / Number(product.price)) * 100) : 0;
  const outOfStock = product.stock <= 0;

  function handleAddToCart(e) {
    e.preventDefault();
    const existingQuantity = cartItems.find((item) => item.id === product.id)?.quantity || 0;
    if (existingQuantity >= product.stock) {
      setWarning(`Stock insuffisant : ${product.stock} unité${product.stock > 1 ? "s" : ""} disponible${product.stock > 1 ? "s" : ""}`);
      setTimeout(() => setWarning(""), 2500);
      return;
    }
    dispatch(
      addItem({
        id: product.id,
        name: product.name,
        price,
        image,
        stock: product.stock,
        quantity: 1,
      })
    );
  }

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col">
      <Link to={`/produits/${product.slug}`} className="relative flex justify-center items-center p-4 bg-gray-50 overflow-hidden">
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
            -{discountPercent}%
          </span>
        )}
        {outOfStock && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10">
            <span className="bg-gray-800 text-white text-xs font-semibold px-3 py-1.5 rounded-full">Rupture de stock</span>
          </div>
        )}
        <img
          src={image}
          alt={product.name}
          className="w-full h-32 sm:h-40 object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/produits/${product.slug}`}>
          <h3 className="text-base font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-green-700 transition">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2 flex-1">{product.description}</p>
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-2 items-baseline">
            <span className="text-xl font-bold text-green-700">{formatPrice(price)}</span>
            {hasDiscount && <span className="text-sm text-gray-400 line-through">{formatPrice(product.price)}</span>}
          </div>
          {!outOfStock && <span className="text-xs text-gray-500">{product.stock} en stock</span>}
        </div>
        <button
          onClick={handleAddToCart}
          disabled={outOfStock}
          className="w-full bg-green-700 text-white py-2.5 rounded-lg hover:bg-green-800 transition font-semibold disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
        >
          <ShoppingCart size={16} /> Ajouter au panier
        </button>
        {warning && <p className="text-xs text-red-500 mt-1.5 text-center">{warning}</p>}
      </div>
    </div>
  );
}

export default ProductCard;
