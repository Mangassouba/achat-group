import { useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingBag,
  Users,
  Truck,
  ArrowLeft,
  LogOut,
  Sun,
  Moon,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { selectCurrentUser, logoutLocal } from "../../features/auth/authSlice.js";
import { useLogoutMutation } from "../../features/auth/authApiSlice.js";
import { selectThemeMode, toggleTheme } from "../../features/theme/themeSlice.js";
import NotificationBell from "../ui/NotificationBell.jsx";

const NAV_ITEMS = [
  { to: "/admin", label: "Tableau de bord", icon: LayoutDashboard, end: true },
  { to: "/admin/produits", label: "Produits", icon: Package },
  { to: "/admin/categories", label: "Catégories", icon: Tags },
  { to: "/admin/commandes", label: "Commandes", icon: ShoppingBag },
  { to: "/admin/utilisateurs", label: "Utilisateurs", icon: Users },
  { to: "/admin/livraisons", label: "Livraisons", icon: Truck },
  { to: "/admin/profil", label: "Mon profil", icon: Settings },
];

function AdminLayout() {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const themeMode = useSelector(selectThemeMode);
  const [logout] = useLogoutMutation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    try {
      await logout().unwrap();
    } finally {
      dispatch(logoutLocal());
    }
  }

  return (
    <div className={themeMode === "dark" ? "dark" : ""}>
      <div className="h-screen flex bg-gray-50 dark:bg-[#0a0a0b] overflow-hidden">
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-[#0d0d0f] border-r border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white flex flex-col shrink-0 transform transition-transform duration-200 lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Achat Group" className="w-10 h-10 rounded-lg object-cover" />
              <div>
                <span className="text-lg font-bold leading-none block">Achat Group</span>
                <p className="text-xs text-gray-500">Espace administration</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
              aria-label="Fermer le menu"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="flex-1 px-3 space-y-1 mt-2 overflow-y-auto">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium border-l-2 transition-colors ${
                    isActive
                      ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-500 text-gray-900 dark:text-white"
                      : "border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-white"
                  }`
                }
              >
                <Icon size={18} /> {label}
              </NavLink>
            ))}
          </nav>
          <div className="p-3 border-t border-gray-200 dark:border-gray-800 space-y-1">
            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-white"
            >
              <ArrowLeft size={18} /> Retour au site
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-white"
            >
              <LogOut size={18} /> Déconnexion
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
          <header className="shrink-0 bg-white dark:bg-[#0d0d0f] border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 py-3 flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Ouvrir le menu"
            >
              <Menu size={20} />
            </button>

            <div className="flex items-center gap-3 sm:gap-4 ml-auto">
              <NotificationBell />
              <button
                onClick={() => dispatch(toggleTheme())}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Changer de thème"
                title={themeMode === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
              >
                {themeMode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <Link to="/admin/profil" className="flex items-center gap-3 hover:opacity-80">
                <span className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-xs font-semibold text-gray-700 dark:text-white">
                  {user?.fullName?.[0]?.toUpperCase() || "?"}
                </span>
                <span className="hidden sm:inline text-sm text-gray-700 dark:text-gray-300">{user?.fullName}</span>
              </Link>
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 overflow-y-auto overflow-x-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
