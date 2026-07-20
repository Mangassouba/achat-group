import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Colonne 1 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="Achat Group" className="h-10 w-10 object-contain" />
              <h3 className="text-xl font-bold">Achat Group</h3>
            </div>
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
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Aucun compte requis pour commander</li>
              <li>Commandez en quelques clics</li>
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
        
        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-center text-gray-400 text-sm">
          <span>&copy; {currentYear} Achat Group. Tous droits réservés.</span>
          <Link to="/connexion" className="text-gray-500 hover:text-white text-xs">
            Espace administration
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;