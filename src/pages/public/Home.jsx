import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGetPopularProductsQuery, useGetRecentProductsQuery } from "../../features/products/productsApiSlice.js";
import { useGetCategoriesQuery } from "../../features/categories/categoriesApiSlice.js";
import ProductCard from "../../components/ui/ProductCard.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";

function ProductGrid({ products, isLoading }) {
  if (isLoading) {
    return <p className="text-center text-gray-500 py-8">Chargement des produits…</p>;
  }
  if (!products?.length) {
    return <p className="text-center text-gray-500 py-8">Aucun produit pour le moment.</p>;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const { data: categoriesData } = useGetCategoriesQuery();
  const { data: popularData, isLoading: popularLoading } = useGetPopularProductsQuery(8);
  const { data: recentData, isLoading: recentLoading } = useGetRecentProductsQuery(8);

  function handleSearchChange(value) {
    setSearch(value);
    if (value) {
      navigate(`/produits?search=${encodeURIComponent(value)}`);
    }
  }

  return (
    <div className="flex items-center justify-center p-4 bg-gray-50">
      <div className="w-[90%] max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-stretch p-4 gap-4">
          <div className="md:w-1/4 p-6 rounded-lg shadow-lg bg-white">
            <h2 className="text-2xl font-bold mb-4">Catégories</h2>
            <ul className="space-y-2">
              {categoriesData?.categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => navigate(`/produits?categoryId=${cat.id}`)}
                    className="w-full text-left hover:bg-green-50 p-2 rounded cursor-pointer"
                  >
                    {cat.icon ? `${cat.icon} ` : ""}
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:w-3/4 p-8 rounded-lg shadow-lg bg-white">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Vos produits, livrés ou prêts à récupérer</h2>
              <p className="text-xl mb-6 text-gray-600">En achat groupé, jusqu'à -50% sur une sélection de produits</p>
              <div className="flex justify-center gap-3 max-w-md mx-auto">
                <SearchBar value={search} onChange={handleSearchChange} />
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 mt-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Comment ça marche ?</h1>
            <p className="text-xl text-gray-600">Commandez vos produits en 3 étapes simples</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 p-4">
            <div className="text-center w-72 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-amber-700">1</span>
              </div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">Recherchez</h2>
              <h3 className="text-xl font-medium text-amber-700 mb-3">Votre produit</h3>
              <p className="text-gray-600">Parcourez le catalogue et trouvez ce qu'il vous faut.</p>
            </div>

            <div className="text-center w-72 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-green-700">2</span>
              </div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">Commandez</h2>
              <h3 className="text-xl font-medium text-green-700 mb-3">En ligne</h3>
              <p className="text-gray-600">Ajoutez vos produits au panier et validez votre commande.</p>
            </div>

            <div className="text-center w-72 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-orange-700">3</span>
              </div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">Recevez</h2>
              <h3 className="text-xl font-medium text-orange-700 mb-3">Chez vous</h3>
              <p className="text-gray-600">Livraison rapide ou retrait, selon votre choix.</p>
            </div>
          </div>
        </div>

        <div className="p-4 mt-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Produits populaires</h2>
          <ProductGrid products={popularData?.products} isLoading={popularLoading} />
        </div>

        <div className="p-4 mt-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Produits récents</h2>
          <ProductGrid products={recentData?.products} isLoading={recentLoading} />
        </div>
      </div>
    </div>
  );
}

export default Home;
