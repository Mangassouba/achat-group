import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ShoppingCart, LogOut, LayoutDashboard, Menu, X } from "lucide-react";
import { selectCartCount } from "../../features/cart/cartSlice.js";
import { selectCurrentUser, selectIsAuthenticated, logoutLocal } from "../../features/auth/authSlice.js";
import { useLogoutMutation } from "../../features/auth/authApiSlice.js";

function Header() {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const [logout] = useLogoutMutation();
  const isAdmin = isAuthenticated && user?.role === "ADMIN";
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    try {
      await logout().unwrap();
    } finally {
      dispatch(logoutLocal());
      setMenuOpen(false);
    }
  }

  const navLinkClass = ({ isActive }) => (isActive ? "text-green-700" : "hover:text-green-700");

  return (
    <header className="w-full border-b bg-white sticky top-0 z-20 shadow-sm">
      <div className="flex justify-between items-center w-[90%] max-w-6xl mx-auto py-3">
        <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <img src="/logo.png" alt="Achat Group" className="h-12 w-12 object-contain" />
          <span className="text-xl font-bold text-green-700 hidden sm:inline">Achat Group</span>
        </Link>

        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <NavLink to="/" className={navLinkClass} end>
            Accueil
          </NavLink>
          <NavLink to="/produits" className={navLinkClass}>
            Catalogue
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className="flex items-center gap-1 hover:text-green-700">
              <LayoutDashboard size={16} /> Admin
            </NavLink>
          )}
        </nav>

        <div className="flex gap-3 items-center">
          <Link to="/panier" className="relative bg-green-700 p-2 rounded text-white hover:bg-green-800" aria-label="Panier">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-gray-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {isAdmin && (
            <button
              onClick={handleLogout}
              className="hidden md:block p-2 rounded text-gray-700 hover:bg-gray-100"
              aria-label="Déconnexion"
            >
              <LogOut size={20} />
            </button>
          )}

          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden p-2 rounded text-gray-700 hover:bg-gray-100"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden border-t bg-white px-[5%] py-3 flex flex-col gap-1 text-gray-700 font-medium">
          <NavLink to="/" className={navLinkClass} end onClick={() => setMenuOpen(false)} >
            <div className="py-2">Accueil</div>
          </NavLink>
          <NavLink to="/produits" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <div className="py-2">Catalogue</div>
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className="flex items-center gap-1 hover:text-green-700 py-2" onClick={() => setMenuOpen(false)}>
              <LayoutDashboard size={16} /> Admin
            </NavLink>
          )}
          {isAdmin && (
            <button onClick={handleLogout} className="flex items-center gap-2 py-2 text-left hover:text-green-700">
              <LogOut size={16} /> Déconnexion
            </button>
          )}
        </nav>
      )}
    </header>
  );
}

export default Header;
