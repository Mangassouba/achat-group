import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowRight, Tag, Truck, ShieldCheck, Search as SearchIcon, Sparkles } from "lucide-react";
import { useGetPopularProductsQuery, useGetRecentProductsQuery } from "../../features/products/productsApiSlice.js";
import { useGetCategoriesQuery } from "../../features/categories/categoriesApiSlice.js";
import ProductCard from "../../components/ui/ProductCard.jsx";
import ProductCardSkeleton from "../../components/ui/ProductCardSkeleton.jsx";
import SearchBar from "../../components/ui/SearchBar.jsx";
import { formatPrice } from "../../utils/currency.js";

const STEPS = [
  {
    number: 1,
    title: "Recherchez",
    subtitle: "Votre produit",
    description: "Parcourez le catalogue et trouvez ce qu'il vous faut.",
    bg: "bg-amber-100",
    color: "text-amber-700",
  },
  {
    number: 2,
    title: "Commandez",
    subtitle: "En ligne",
    description: "Ajoutez vos produits au panier et validez votre commande.",
    bg: "bg-green-100",
    color: "text-green-700",
  },
  {
    number: 3,
    title: "Recevez",
    subtitle: "Chez vous",
    description: "Livraison rapide ou retrait, selon votre choix.",
    bg: "bg-orange-100",
    color: "text-orange-700",
  },
];

function ProductSection({ title, products, isLoading, viewAllHref }) {
  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{title}</h2>
        <Link
          to={viewAllHref}
          className="flex items-center gap-1 text-sm sm:text-base text-green-700 font-semibold hover:text-green-800"
        >
          Voir tout <ArrowRight size={16} />
        </Link>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : !products?.length ? (
        <p className="text-center text-gray-500 py-12 bg-white rounded-xl border border-dashed border-gray-200">
          Aucun produit pour le moment.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const { data: categoriesData } = useGetCategoriesQuery();
  const { data: popularData, isLoading: popularLoading } = useGetPopularProductsQuery(8);
  const { data: recentData, isLoading: recentLoading } = useGetRecentProductsQuery(8);

  const dealProducts = useMemo(() => {
    const combined = [...(popularData?.products || []), ...(recentData?.products || [])];
    const seen = new Set();
    return combined.filter((p) => {
      if (p.discountPrice == null || seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    });
  }, [popularData, recentData]);

  const featuredDeal = dealProducts[0];

  function handleSearchChange(value) {
    setSearch(value);
    if (value) navigate(`/produits?search=${encodeURIComponent(value)}`);
  }

  return (
    <div className="bg-gray-50">
      <div className="w-[90%] max-w-6xl mx-auto py-8">
        {/* Hero */}
        <section className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-700 to-emerald-600 px-6 py-12 sm:px-12 sm:py-16 text-white shadow-lg">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10" />
            <div className="absolute -bottom-28 -left-16 w-64 h-64 rounded-full bg-white/10" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 bg-white/15 text-xs font-semibold px-3 py-1 rounded-full mb-5">
                <Sparkles size={12} /> Achat groupé
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 max-w-lg leading-tight">
                Vos produits, livrés ou prêts à récupérer
              </h1>
              <p className="text-base sm:text-lg text-green-50 mb-8 max-w-md">
                En achat groupé, jusqu'à -50% sur une sélection de produits
              </p>
              <div className="max-w-md mb-8">
                <SearchBar value={search} onChange={handleSearchChange} placeholder="Rechercher un produit…" />
              </div>
              <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm">
                <span className="flex items-center gap-1.5 bg-white/15 rounded-full px-3.5 py-1.5">
                  <Tag size={14} /> Jusqu'à -50%
                </span>
                <span className="flex items-center gap-1.5 bg-white/15 rounded-full px-3.5 py-1.5">
                  <Truck size={14} /> Livraison ou retrait
                </span>
                <span className="flex items-center gap-1.5 bg-white/15 rounded-full px-3.5 py-1.5">
                  <ShieldCheck size={14} /> Achat groupé sécurisé
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-gray-100 shadow-lg p-6 flex flex-col">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Offre du moment</h2>
            {popularLoading || recentLoading ? (
              <div className="flex-1 animate-pulse space-y-3">
                <div className="w-full h-28 bg-gray-200 rounded-xl" />
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            ) : featuredDeal ? (
              <Link
                to={`/produits/${featuredDeal.slug}`}
                className="flex-1 flex flex-col group"
              >
                <div className="relative bg-gray-50 rounded-xl flex items-center justify-center h-32 mb-4 overflow-hidden">
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    -{Math.round((1 - Number(featuredDeal.discountPrice) / Number(featuredDeal.price)) * 100)}%
                  </span>
                  <img
                    src={featuredDeal.images?.[0]?.url || "https://placehold.co/300x300?text=Produit"}
                    alt={featuredDeal.name}
                    className="h-full object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{featuredDeal.name}</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-xl font-bold text-green-700">{formatPrice(featuredDeal.discountPrice)}</span>
                  <span className="text-sm text-gray-400 line-through">{formatPrice(featuredDeal.price)}</span>
                </div>
                <span className="mt-auto flex items-center justify-center gap-1.5 bg-green-700 text-white py-2.5 rounded-lg font-semibold text-sm group-hover:bg-green-800 transition">
                  Découvrir <ArrowRight size={14} />
                </span>
              </Link>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
                <SearchIcon className="text-gray-300 mb-3" size={32} />
                <p className="text-sm text-gray-500 mb-4">Découvrez toute notre sélection de produits.</p>
                <Link
                  to="/produits"
                  className="text-green-700 font-semibold text-sm hover:underline flex items-center gap-1"
                >
                  Voir le catalogue <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Categories */}
        {categoriesData?.categories.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Catégories</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
              {categoriesData.categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => navigate(`/produits?categoryId=${cat.id}`)}
                  className="flex flex-col items-center gap-2 group"
                >
                  <span className="w-16 h-16 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-2xl group-hover:border-green-600 group-hover:shadow-md transition">
                    {cat.icon || "🛒"}
                  </span>
                  <span className="text-xs font-medium text-gray-700 text-center line-clamp-1 group-hover:text-green-700">
                    {cat.name}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Value props */}
        <section className="mt-16 grid sm:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100"
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${step.bg}`}>
                <span className={`text-2xl font-bold ${step.color}`}>{step.number}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{step.title}</h3>
              <p className={`text-sm font-medium mb-2 ${step.color}`}>{step.subtitle}</p>
              <p className="text-gray-600 text-sm">{step.description}</p>
            </div>
          ))}
        </section>

        <ProductSection
          title="Produits populaires"
          products={popularData?.products}
          isLoading={popularLoading}
          viewAllHref="/produits?sort=popular"
        />

        {dealProducts.length > 0 && (
          <section className="mt-16 relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-800 to-emerald-700 px-6 py-10 sm:px-10 sm:py-12">
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/5" />
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
                    <Tag size={12} /> Bons plans
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">Offres du moment</h2>
                </div>
                <Link
                  to="/produits"
                  className="hidden sm:flex items-center gap-1 text-white/90 font-semibold hover:text-white"
                >
                  Voir tout <ArrowRight size={16} />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {dealProducts.slice(0, 4).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

        <ProductSection
          title="Produits récents"
          products={recentData?.products}
          isLoading={recentLoading}
          viewAllHref="/produits?sort=recent"
        />
      </div>
    </div>
  );
}

export default Home;
