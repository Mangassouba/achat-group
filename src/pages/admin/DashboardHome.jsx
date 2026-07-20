import { Package, ShoppingBag, Users, Truck } from "lucide-react";
import { useGetProductsQuery } from "../../features/products/productsApiSlice.js";
import { useGetAllOrdersQuery } from "../../features/orders/ordersApiSlice.js";
import { useGetUsersQuery } from "../../features/users/usersApiSlice.js";
import { useGetDeliveriesQuery } from "../../features/deliveries/deliveriesApiSlice.js";

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color}`}>
        <Icon className="text-white" size={22} />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-800">{value ?? "…"}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function DashboardHome() {
  const { data: productsData } = useGetProductsQuery({ limit: 1 });
  const { data: ordersData } = useGetAllOrdersQuery({ limit: 1 });
  const { data: usersData } = useGetUsersQuery();
  const { data: deliveriesData } = useGetDeliveriesQuery({ status: "UNASSIGNED" });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Tableau de bord</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard icon={Package} label="Produits" value={productsData?.meta.total} color="bg-blue-500" />
        <StatCard icon={ShoppingBag} label="Commandes" value={ordersData?.meta.total} color="bg-green-500" />
        <StatCard icon={Users} label="Utilisateurs" value={usersData?.users.length} color="bg-purple-500" />
        <StatCard icon={Truck} label="Livraisons à assigner" value={deliveriesData?.deliveries.length} color="bg-orange-500" />
      </div>
    </div>
  );
}

export default DashboardHome;
