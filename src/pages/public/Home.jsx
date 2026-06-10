import React from "react";
import Header from "../../components/layouts/Header";
import Footer from "../../components/layouts/Footer";

function Home() {
  return (
    <div>
      <Header />
      <div className="flex items-center justify-center p-4 bg-gray-50">
        <div className="w-[80%] mx-auto">
          {/* Bannière et Catégorie */}
          <div className="flex items-center p-4 gap-4">
            <div className="w-1/4  p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-4">Catégories</h2>
              <ul className="space-y-2">
                <li className="hover:bg-blue-700 p-2 rounded cursor-pointer">
                  📱 Électronique
                </li>
                <li className="hover:bg-blue-700 p-2 rounded cursor-pointer">
                  👕 Mode
                </li>
                <li className="hover:bg-blue-700 p-2 rounded cursor-pointer">
                  🏠 Maison
                </li>
              </ul>
            </div>
            <div className="w-3/4 p-8 rounded-lg shadow-lg">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">
                  Vos produits alimentaires, livrés ou prêts à récupérer
                </h2>
                <p className="text-xl mb-6">
                  Jusqu'à -50% sur une sélection de produits
                </p>
                <div className="flex justify-center gap-3 max-w-md mx-auto">
                  <input
                    type="text"
                    placeholder="Rechercher un produit..."
                    className="flex-1 px-4 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                  <button className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition transform hover:scale-105 shadow-lg">
                    🔍 Rechercher
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Comment ça marche */}
          <div className="p-4 mt-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">
                Comment ça marche ?
              </h1>
              <p className="text-xl text-gray-600">
                Commandez vos produits alimentaires en 3 étapes simples
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 p-4">
              {/* Étape 1 */}
              <div className="text-center w-72 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-blue-600">1</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                  Recherchez
                </h2>
                <h3 className="text-xl font-medium text-blue-600 mb-3">
                  Votre produit
                </h3>
                <p className="text-gray-600">
                  Tapez le nom du produit et trouvez instantanément les
                  commerces qui l'ont en stock près de chez vous.
                </p>
              </div>

              {/* Étape 2 */}
              <div className="text-center w-72 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-green-600">2</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                  Commandez
                </h2>
                <h3 className="text-xl font-medium text-green-600 mb-3">
                  En ligne
                </h3>
                <p className="text-gray-600">
                  Ajoutez vos produits au panier et passez votre commande en
                  quelques clics.
                </p>
              </div>

              {/* Étape 3 */}
              <div className="text-center w-72 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-purple-600">3</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                  Recevez
                </h2>
                <h3 className="text-xl font-medium text-purple-600 mb-3">
                  Chez vous
                </h3>
                <p className="text-gray-600">
                  Livraison rapide à domicile ou retrait en magasin selon votre
                  choix.
                </p>
              </div>
            </div>
          </div>

          {/* Produits disponibles */}
          <div className="p-4 mt-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Produits disponibles
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Produit 1 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <div className="flex justify-center items-center p-3">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrZHaomR9X2tvvt0aWMC_rUUptiylbH1CT3Q&s"
                    alt="Produit"
                    className="w-48 h-48 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Smartphone X200
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Lorem ipsum dolor sit amet consectetur.
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500">★★★★☆</span>
                      <span className="text-gray-500">(24 avis)</span>
                    </div>
                    <div className="flex gap-3 items-center">
                      <span className="text-2xl font-bold text-blue-600">
                        599€
                      </span>
                      <span className="text-gray-400 line-through">799€</span>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                    🛒 Ajouter au panier
                  </button>
                </div>
              </div>

              {/* Produit 2 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <div className="flex justify-center items-center p-3">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrZHaomR9X2tvvt0aWMC_rUUptiylbH1CT3Q&s"
                    alt="Produit"
                    className="w-48 h-48 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Casque Audio Pro
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Lorem ipsum dolor sit amet consectetur.
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500">★★★★★</span>
                      <span className="text-gray-500">(128 avis)</span>
                    </div>
                    <div className="flex gap-3 items-center">
                      <span className="text-2xl font-bold text-blue-600">
                        129€
                      </span>
                      <span className="text-gray-400 line-through">199€</span>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                    🛒 Ajouter au panier
                  </button>
                </div>
              </div>

              {/* Produit 3 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <div className="flex justify-center items-center p-3">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrZHaomR9X2tvvt0aWMC_rUUptiylbH1CT3Q&s"
                    alt="Produit"
                    className="w-48 h-48 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Montre Connectée
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Lorem ipsum dolor sit amet consectetur.
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500">★★★★☆</span>
                      <span className="text-gray-500">(56 avis)</span>
                    </div>
                    <div className="flex gap-3 items-center">
                      <span className="text-2xl font-bold text-blue-600">
                        249€
                      </span>
                      <span className="text-gray-400 line-through">349€</span>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                    🛒 Ajouter au panier
                  </button>
                </div>
              </div>

              {/* Produit 4 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <div className="flex justify-center items-center p-3">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrZHaomR9X2tvvt0aWMC_rUUptiylbH1CT3Q&s"
                    alt="Produit"
                    className="w-48 h-48 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Enceinte Bluetooth
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Lorem ipsum dolor sit amet consectetur.
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500">★★★★☆</span>
                      <span className="text-gray-500">(89 avis)</span>
                    </div>
                    <div className="flex gap-3 items-center">
                      <span className="text-2xl font-bold text-blue-600">
                        79€
                      </span>
                      <span className="text-gray-400 line-through">129€</span>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                    🛒 Ajouter au panier
                  </button>
                </div>
              </div>

              {/* Produit 5 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <div className="flex justify-center items-center p-3">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrZHaomR9X2tvvt0aWMC_rUUptiylbH1CT3Q&s"
                    alt="Produit"
                    className="w-48 h-48 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Tablette Graphique
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Lorem ipsum dolor sit amet consectetur.
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500">★★★★★</span>
                      <span className="text-gray-500">(203 avis)</span>
                    </div>
                    <div className="flex gap-3 items-center">
                      <span className="text-2xl font-bold text-blue-600">
                        199€
                      </span>
                      <span className="text-gray-400 line-through">299€</span>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                    🛒 Ajouter au panier
                  </button>
                </div>
              </div>

              {/* Produit 6 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <div className="flex justify-center items-center p-3">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrZHaomR9X2tvvt0aWMC_rUUptiylbH1CT3Q&s"
                    alt="Produit"
                    className="w-48 h-48 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Appareil Photo
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Lorem ipsum dolor sit amet consectetur.
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500">★★★★☆</span>
                      <span className="text-gray-500">(67 avis)</span>
                    </div>
                    <div className="flex gap-3 items-center">
                      <span className="text-2xl font-bold text-blue-600">
                        449€
                      </span>
                      <span className="text-gray-400 line-through">649€</span>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                    🛒 Ajouter au panier
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Home;
