import { Link } from 'react-router-dom';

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
              <li><Link to="/" className="text-gray-400 hover:text-white">Accueil</Link></li>
              <li><Link to="/produits" className="text-gray-400 hover:text-white">Catalogue</Link></li>
              <li><Link to="/panier" className="text-gray-400 hover:text-white">Panier</Link></li>
            </ul>
          </div>
          
          {/* Colonne 3 */}
          <div>
            <h4 className="font-semibold mb-4">Service client</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/mes-commandes" className="text-gray-400 hover:text-white">Mes commandes</Link></li>
              <li><Link to="/connexion" className="text-gray-400 hover:text-white">Connexion</Link></li>
              <li><Link to="/inscription" className="text-gray-400 hover:text-white">Créer un compte</Link></li>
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