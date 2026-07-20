import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center py-24">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-gray-600 mb-6">Cette page n'existe pas.</p>
      <Link to="/" className="text-green-700 hover:underline">
        ← Retour à l'accueil
      </Link>
    </div>
  );
}

export default NotFound;
