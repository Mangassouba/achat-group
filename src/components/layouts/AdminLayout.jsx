import { NavLink, Outlet, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LayoutDashboard, Package, Tags, ShoppingBag, Users, Truck, ArrowLeft, LogOut, ShoppingBag as LogoIcon } from "lucide-react";
import { selectCurrentUser, logoutLocal } from "../../features/auth/authSlice.js";
import { useLogoutMutation } from "../../features/auth/authApiSlice.js";

const NAV_ITEMS = [
  { to: "/admin", label: "Tableau de bord", icon: LayoutDashboard, end: true },
  { to: "/admin/produits", label: "Produits", icon: Package },
  { to: "/admin/categories", label: "Catégories", icon: Tags },
  { to: "/admin/commandes", label: "Commandes", icon: ShoppingBag },
  { to: "/admin/utilisateurs", label: "Utilisateurs", icon: Users },
  { to: "/admin/livraisons", label: "Livraisons", icon: Truck },
];

function AdminLayout() {
  const dispatch = useDispatch();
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
    <div className="min-h-screen flex bg-[#0a0a0b]">
      <aside className="w-64 bg-[#0d0d0f] border-r border-gray-800 text-white flex flex-col shrink-0">
        <div className="p-5 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
            <LogoIcon size={18} className="text-black" />
          </span>
          <div>
            <span className="text-lg font-bold leading-none block">Achat Group</span>
            <p className="text-xs text-gray-500">Espace administration</p>
          </div>
        </div>
        <nav className="flex-1 px-3 space-y-1 mt-2">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium border-l-2 transition-colors ${
                  isActive
                    ? "bg-emerald-500/10 border-emerald-500 text-white"
                    : "border-transparent text-gray-400 hover:bg-gray-800/60 hover:text-white"
                }`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-800 space-y-1">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:bg-gray-800/60 hover:text-white">
            <ArrowLeft size={18} /> Retour au site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:bg-gray-800/60 hover:text-white"
          >
            <LogOut size={18} /> Déconnexion
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-[#0d0d0f] border-b border-gray-800 px-6 py-3 flex justify-end items-center">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-semibold text-white">
              {user?.fullName?.[0]?.toUpperCase() || "?"}
            </span>
            <span className="text-sm text-gray-300">{user?.fullName}</span>
          </div>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
