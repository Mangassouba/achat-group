import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ShoppingCart } from "lucide-react";
import { useGetProductQuery } from "../../features/products/productsApiSlice.js";
import { addItem } from "../../features/cart/cartSlice.js";
import QuantityStepper from "../../components/ui/QuantityStepper.jsx";
import { formatPrice } from "../../utils/currency.js";

function ProductDetail() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useGetProductQuery(slug);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  if (isLoading) {
    return <p className="text-center py-16 text-gray-500">Chargement du produit…</p>;
  }

  if (isError || !data?.product) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600 mb-4">Ce produit est introuvable.</p>
        <Link to="/produits" className="text-green-700">
          ← Retour au catalogue
        </Link>
      </div>
    );
  }

  const { product } = data;
  const images = product.images?.length ? product.images : [{ url: "https://placehold.co/600x600?text=Produit" }];
  const price = Number(product.discountPrice ?? product.price);
  const hasDiscount = product.discountPrice != null;
  const outOfStock = product.stock <= 0;

  function handleAddToCart() {
    dispatch(
      addItem({
        id: product.id,
        name: product.name,
        price,
        image: images[0].url,
        stock: product.stock,
        quantity,
      })
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="w-[90%] max-w-6xl mx-auto py-8">
      <nav className="text-sm text-gray-500 mb-6">
        <Link to="/produits" className="hover:text-green-700">
          Catalogue
        </Link>{" "}
        / {product.category?.name} / <span className="text-gray-800">{product.name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-10 bg-white rounded-xl shadow-lg p-6">
        <div className="lg:w-1/2">
          <div className="rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center h-64 sm:h-96">
            <img src={images[activeImage].url} alt={product.name} className="max-h-full object-contain" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 mt-3">
              {images.map((img, index) => (
                <button
                  key={img.id ?? index}
                  onClick={() => setActiveImage(index)}
                  className={`w-16 h-16 rounded border-2 overflow-hidden ${
                    index === activeImage ? "border-green-700" : "border-transparent"
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:w-1/2 flex flex-col">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-6 whitespace-pre-line">{product.description}</p>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold text-green-700">{formatPrice(price)}</span>
            {hasDiscount && <span className="text-gray-400 line-through text-xl">{formatPrice(product.price)}</span>}
          </div>

          <p className={`mb-6 font-medium ${outOfStock ? "text-red-500" : "text-green-600"}`}>
            {outOfStock ? "Rupture de stock" : `${product.stock} unités disponibles`}
          </p>

          {!outOfStock && (
            <div className="flex items-center gap-6 mb-6">
              <span className="text-gray-700">Quantité</span>
              <QuantityStepper quantity={quantity} onChange={setQuantity} max={product.stock} />
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            className="bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <ShoppingCart size={20} /> {added ? "Ajouté !" : "Ajouter au panier"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
