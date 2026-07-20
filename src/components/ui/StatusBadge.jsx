const ORDER_STATUS_STYLES = {
  PENDING: { label: "En attente", className: "bg-yellow-100 text-yellow-800" },
  CONFIRMED: { label: "Confirmée", className: "bg-blue-100 text-blue-800" },
  PROCESSING: { label: "En préparation", className: "bg-indigo-100 text-indigo-800" },
  SHIPPED: { label: "Expédiée", className: "bg-purple-100 text-purple-800" },
  DELIVERED: { label: "Livrée", className: "bg-green-100 text-green-800" },
  CANCELLED: { label: "Annulée", className: "bg-red-100 text-red-800" },
};

const DELIVERY_STATUS_STYLES = {
  UNASSIGNED: { label: "Non assignée", className: "bg-gray-100 text-gray-800" },
  ASSIGNED: { label: "Assignée", className: "bg-blue-100 text-blue-800" },
  IN_TRANSIT: { label: "En transit", className: "bg-purple-100 text-purple-800" },
  DELIVERED: { label: "Livrée", className: "bg-green-100 text-green-800" },
  FAILED: { label: "Échec", className: "bg-red-100 text-red-800" },
};

// Dark-surface variants: validated status palette (good/warning/info/critical)
// stepped for a dark card background, per the reference dataviz palette.
const ORDER_STATUS_STYLES_DARK = {
  PENDING: { label: "En attente", className: "bg-[#fab219]/15 text-[#fab219]" },
  CONFIRMED: { label: "Confirmée", className: "bg-[#3987e5]/15 text-[#3987e5]" },
  PROCESSING: { label: "En préparation", className: "bg-[#3987e5]/15 text-[#3987e5]" },
  SHIPPED: { label: "Expédiée", className: "bg-[#9085e9]/15 text-[#9085e9]" },
  DELIVERED: { label: "Livrée", className: "bg-[#0ca30c]/15 text-[#0ca30c]" },
  CANCELLED: { label: "Annulée", className: "bg-[#d03b3b]/15 text-[#d03b3b]" },
};

const DELIVERY_STATUS_STYLES_DARK = {
  UNASSIGNED: { label: "Non assignée", className: "bg-[#fab219]/15 text-[#fab219]" },
  ASSIGNED: { label: "Assignée", className: "bg-[#3987e5]/15 text-[#3987e5]" },
  IN_TRANSIT: { label: "En transit", className: "bg-[#9085e9]/15 text-[#9085e9]" },
  DELIVERED: { label: "Livrée", className: "bg-[#0ca30c]/15 text-[#0ca30c]" },
  FAILED: { label: "Échec", className: "bg-[#d03b3b]/15 text-[#d03b3b]" },
};

function StatusBadge({ status, type = "order", dark = false }) {
  const styles = dark
    ? type === "delivery"
      ? DELIVERY_STATUS_STYLES_DARK
      : ORDER_STATUS_STYLES_DARK
    : type === "delivery"
      ? DELIVERY_STATUS_STYLES
      : ORDER_STATUS_STYLES;
  const fallback = dark ? { label: status, className: "bg-gray-500/15 text-gray-300" } : { label: status, className: "bg-gray-100 text-gray-800" };
  const { label, className } = styles[status] || fallback;

  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${className}`}>{label}</span>;
}

export default StatusBadge;
