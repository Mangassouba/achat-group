import React, { useState } from 'react';

function Panier() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Smartphone X200", price: 599.99, quantity: 1, image: "https://via.placeholder.com/100/4CAF50/white?text=Smartphone" },
    { id: 2, name: "Casque Audio Pro", price: 129.99, quantity: 2, image: "https://via.placeholder.com/100/FF9800/white?text=Casque" },
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Mon Panier ({cartItems.length} articles)</h1>
        
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-gray-600">Votre panier est vide</p>
            <a href="/produits" className="text-blue-600 mt-4 inline-block">→ Voir les produits</a>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3">
              {cartItems.map(item => (
                <div key={item.id} className="bg-white rounded-lg p-4 mb-4 flex gap-4">
                  <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-blue-600 font-bold">{item.price}€</p>
                    <div className="flex gap-3 mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 border rounded">-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 border rounded">+</button>
                      <button onClick={() => removeItem(item.id)} className="text-red-500 ml-4">Supprimer</button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{(item.price * item.quantity).toFixed(2)}€</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="lg:w-1/3">
              <div className="bg-white rounded-lg p-6 sticky top-4">
                <h2 className="text-xl font-bold mb-4">Total</h2>
                <div className="flex justify-between text-2xl font-bold">
                  <span>Total :</span>
                  <span className="text-blue-600">{total.toFixed(2)}€</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold mt-4">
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