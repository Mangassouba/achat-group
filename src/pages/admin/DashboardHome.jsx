import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Layers, RotateCcw, Calendar, CalendarDays, TrendingUp, ShoppingCart, RefreshCw, Truck, CheckCircle2 } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useGetOrderStatsQuery } from "../../features/orders/ordersApiSlice.js";
import { useGetPopularProductsQuery } from "../../features/products/productsApiSlice.js";
import { selectThemeMode } from "../../features/theme/themeSlice.js";
import { formatPrice as formatCurrency } from "../../utils/currency.js";

// Validated categorical slots (blue, green, magenta, yellow) — dataviz palette reference, light and dark steps.
const PIE_COLORS_DARK = ["#3987e5", "#008300", "#d55181", "#c98500"];
const PIE_COLORS_LIGHT = ["#2a78d6", "#008300", "#e87ba4", "#eda100"];
const AXIS_COLOR = "#898781"; // "muted" ink — identical on both surfaces per the palette reference

function KpiCard({ icon: Icon, label, value, className }) {
  return (
    <div className={`rounded-xl p-5 flex flex-col items-center text-center gap-2 ${className}`}>
      <Icon className="text-white/90" size={26} />
      <p className="text-white/80 text-sm font-medium">{label}</p>
      <p className="text-white text-2xl font-bold">{formatCurrency(value)}</p>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, iconBg }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
        <Icon className="text-white" size={20} />
      </div>
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">{label}</p>
        <p className="text-gray-900 dark:text-white text-xl font-bold">{value ?? "…"}</p>
      </div>
    </div>
  );
}

function ChartTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm shadow-xl">
      {label && <p className="text-gray-500 dark:text-gray-400 mb-1">{label}</p>}
      {payload.map((entry) => (
        <p key={entry.dataKey ?? entry.name} className="text-gray-900 dark:text-white font-semibold">
          {entry.name && !label ? `${entry.name}: ` : ""}
          {formatter ? formatter(entry.value) : entry.value}
        </p>
      ))}
    </div>
  );
}

function DashboardHome() {
  const { data: statsData, isLoading: statsLoading } = useGetOrderStatsQuery();
  const { data: popularData } = useGetPopularProductsQuery(4);
  const [metric, setMetric] = useState("revenue");
  const [period, setPeriod] = useState("week");
  const isDark = useSelector(selectThemeMode) === "dark";

  const chartSurface = isDark ? "#0d0d0f" : "#fcfcfb";
  const gridColor = isDark ? "#2c2c2a" : "#e1e0d9";
  const pieColors = isDark ? PIE_COLORS_DARK : PIE_COLORS_LIGHT;

  const stats = statsData?.stats;

  const chartData = useMemo(() => {
    if (period === "month") {
      return (stats?.monthlySales || []).map((row) => {
        const [year, month] = row.month.split("-").map(Number);
        return { ...row, label: new Date(year, month - 1, 1).toLocaleDateString("fr-FR", { month: "short", year: "2-digit" }) };
      });
    }
    if (period === "year") {
      return (stats?.yearlySales || []).map((row) => ({ ...row, label: row.year }));
    }
    return (stats?.weeklySales || []).map((row) => ({
      ...row,
      label: new Date(row.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" }),
    }));
  }, [stats, period]);

  const chartTitle = { week: "Ventes de la semaine", month: "Ventes par mois", year: "Ventes par année" }[period];

  const pieData = useMemo(
    () => (popularData?.products || []).map((p) => ({ name: p.name, value: p.salesCount })),
    [popularData]
  );
  const hasSales = pieData.some((p) => p.value > 0);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Tableau de bord</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        <KpiCard icon={Layers} label="Aujourd'hui" value={stats?.todayRevenue} className="bg-teal-600" />
        <KpiCard icon={RotateCcw} label="Hier" value={stats?.yesterdayRevenue} className="bg-orange-500" />
        <KpiCard icon={Calendar} label="Ce mois-ci" value={stats?.thisMonthRevenue} className="bg-blue-600" />
        <KpiCard icon={CalendarDays} label="Mois dernier" value={stats?.lastMonthRevenue} className="bg-cyan-700" />
        <KpiCard icon={TrendingUp} label="Ventes totales" value={stats?.allTimeRevenue} className="bg-emerald-600" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={ShoppingCart} label="Total commandes" value={stats?.totalOrders} iconBg="bg-orange-500" />
        <StatCard icon={RefreshCw} label="Commandes en attente" value={stats?.pendingOrders} iconBg="bg-teal-600" />
        <StatCard icon={Truck} label="Commandes en cours" value={stats?.processingOrders} iconBg="bg-blue-600" />
        <StatCard icon={CheckCircle2} label="Commandes livrées" value={stats?.deliveredOrders} iconBg="bg-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <h2 className="text-gray-900 dark:text-white font-bold text-lg mb-4">{chartTitle}</h2>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex gap-2">
              <button
                onClick={() => setMetric("revenue")}
                className={`px-3 py-1 rounded text-sm font-medium border-b-2 ${
                  metric === "revenue"
                    ? "text-emerald-600 dark:text-emerald-400 border-emerald-500"
                    : "text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-800 dark:hover:text-gray-200"
                }`}
              >
                Ventes
              </button>
              <button
                onClick={() => setMetric("orders")}
                className={`px-3 py-1 rounded text-sm font-medium border-b-2 ${
                  metric === "orders"
                    ? "text-emerald-600 dark:text-emerald-400 border-emerald-500"
                    : "text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-800 dark:hover:text-gray-200"
                }`}
              >
                Commandes
              </button>
            </div>

            <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              {[
                { key: "week", label: "Semaine" },
                { key: "month", label: "Mois" },
                { key: "year", label: "Année" },
              ].map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setPeriod(opt.key)}
                  className={`px-3 py-1 rounded-md text-sm font-medium ${
                    period === opt.key
                      ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {statsLoading ? (
            <p className="text-gray-500 text-sm py-16 text-center">Chargement…</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={chartData} margin={{ left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="label" stroke={AXIS_COLOR} tick={{ fill: AXIS_COLOR, fontSize: 12 }} axisLine={{ stroke: gridColor }} tickLine={false} />
                <YAxis stroke={AXIS_COLOR} tick={{ fill: AXIS_COLOR, fontSize: 12 }} axisLine={false} tickLine={false} width={60} />
                <Tooltip
                  content={
                    <ChartTooltip formatter={(v) => (metric === "revenue" ? formatCurrency(v) : `${v} commande${v > 1 ? "s" : ""}`)} />
                  }
                  cursor={{ stroke: gridColor }}
                />
                <Line
                  type="monotone"
                  dataKey={metric}
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "#10b981", strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: "#10b981", stroke: chartSurface, strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
          <h2 className="text-gray-900 dark:text-white font-bold text-lg mb-4">Produits les plus vendus</h2>

          {!hasSales ? (
            <p className="text-gray-500 text-sm py-16 text-center">Pas encore de ventes à afficher.</p>
          ) : (
            <>
              <div className="flex flex-wrap gap-x-5 gap-y-2 mb-4">
                {pieData.map((entry, i) => (
                  <div key={entry.name} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: pieColors[i % pieColors.length] }} />
                    {entry.name}
                  </div>
                ))}
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    stroke={chartSurface}
                    strokeWidth={2}
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={entry.name} fill={pieColors[i % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip formatter={(v) => `${v} vente${v > 1 ? "s" : ""}`} />} />
                </PieChart>
              </ResponsiveContainer>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;
