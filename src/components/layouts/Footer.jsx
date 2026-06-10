import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Colonne 1 */}
          <div>
            <h3 className="text-xl font-bold mb-4">Achat Group</h3>
            <p className="text-gray-400 text-sm">
              Votre boutique en ligne pour tous vos besoins quotidiens.
            </p>
          </div>
          
          {/* Colonne 2 */}
          <div>
            <h4 className="font-semibold mb-4">Liens utiles</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-gray-400 hover:text-white">Accueil</a></li>
              <li><a href="/categories" className="text-gray-400 hover:text-white">Catégories</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white">Contact</a></li>
            </ul>
          </div>
          
          {/* Colonne 3 */}
          <div>
            <h4 className="font-semibold mb-4">Service client</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/faq" className="text-gray-400 hover:text-white">FAQ</a></li>
              <li><a href="/livraison" className="text-gray-400 hover:text-white">Livraison</a></li>
              <li><a href="/retours" className="text-gray-400 hover:text-white">Retours</a></li>
            </ul>
          </div>
          
          {/* Colonne 4 */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📞 +33 1 23 45 67 89</li>
              <li>✉️ contact@achatgroup.com</li>
              <li>📍 Paris, France</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400 text-sm">
          &copy; {currentYear} Achat Group. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

export default Footer;