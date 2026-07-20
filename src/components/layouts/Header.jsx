import { Link, NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ShoppingCart, User, LogOut, PackageSearch, LayoutDashboard } from "lucide-react";
import { selectCartCount } from "../../features/cart/cartSlice.js";
import { selectCurrentUser, selectIsAuthenticated, logoutLocal } from "../../features/auth/authSlice.js";
import { useLogoutMutation } from "../../features/auth/authApiSlice.js";

function Header() {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const [logout] = useLogoutMutation();

  async function handleLogout() {
    try {
      await logout().unwrap();
    } finally {
      dispatch(logoutLocal());
    }
  }

  return (
    <header className="flex justify-center items-center w-full border-b bg-white sticky top-0 z-20 shadow-sm">
      <div className="flex justify-between items-center w-[90%] max-w-6xl py-3">
        <Link to="/" className="text-xl font-bold text-blue-600">
          Achat Group
        </Link>

        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <NavLink to="/" className={({ isActive }) => (isActive ? "text-blue-600" : "hover:text-blue-600")} end>
            Accueil
          </NavLink>
          <NavLink to="/produits" className={({ isActive }) => (isActive ? "text-blue-600" : "hover:text-blue-600")}>
            Catalogue
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/mes-commandes" className={({ isActive }) => (isActive ? "text-blue-600" : "hover:text-blue-600")}>
              Mes commandes
            </NavLink>
          )}
          {user?.role === "ADMIN" && (
            <NavLink to="/admin" className="flex items-center gap-1 hover:text-blue-600">
              <LayoutDashboard size={16} /> Admin
            </NavLink>
          )}
        </nav>

        <div className="flex gap-3 items-center">
          <Link to="/panier" className="relative bg-blue-500 p-2 rounded text-white hover:bg-blue-600" aria-label="Panier">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/mes-commandes"
                className="hidden sm:flex items-center gap-1 text-sm text-gray-700 hover:text-blue-600"
              >
                <PackageSearch size={16} /> {user?.fullName}
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 rounded text-gray-700 hover:bg-gray-100"
                aria-label="Déconnexion"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/connexion" className="bg-blue-500 p-2 rounded text-white hover:bg-blue-600 flex items-center gap-1">
              <User size={18} /> Connexion
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
