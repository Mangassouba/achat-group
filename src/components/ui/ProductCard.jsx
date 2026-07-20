import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ShoppingCart } from "lucide-react";
import { addItem } from "../../features/cart/cartSlice.js";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const image = product.images?.[0]?.url || "https://placehold.co/400x400?text=Produit";
  const price = Number(product.discountPrice ?? product.price);
  const hasDiscount = product.discountPrice != null;
  const outOfStock = product.stock <= 0;

  function handleAddToCart(e) {
    e.preventDefault();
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
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition flex flex-col">
      <Link to={`/produits/${product.slug}`} className="flex justify-center items-center p-3">
        <img src={image} alt={product.name} className="w-48 h-48 object-cover" />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/produits/${product.slug}`}>
          <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">{product.name}</h3>
        </Link>
        <p className="text-gray-600 mb-4 line-clamp-2 flex-1">{product.description}</p>
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-3 items-center">
            <span className="text-2xl font-bold text-green-700">{price.toFixed(2)}€</span>
            {hasDiscount && <span className="text-gray-400 line-through">{Number(product.price).toFixed(2)}€</span>}
          </div>
          {outOfStock ? (
            <span className="text-red-500 text-sm font-semibold">Rupture</span>
          ) : (
            <span className="text-gray-500 text-sm">{product.stock} en stock</span>
          )}
        </div>
        <button
          onClick={handleAddToCart}
          disabled={outOfStock}
          className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <ShoppingCart size={18} /> Ajouter au panier
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
