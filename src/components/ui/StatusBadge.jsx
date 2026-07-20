// Light-mode pastel pills + dark-mode variants stepped from the validated
// status palette (good/warning/info/critical) for a dark card background.
const ORDER_STATUS_STYLES = {
  PENDING: { label: "En attente", className: "bg-yellow-100 text-yellow-800 dark:bg-[#fab219]/15 dark:text-[#fab219]" },
  CONFIRMED: { label: "Confirmée", className: "bg-blue-100 text-blue-800 dark:bg-[#3987e5]/15 dark:text-[#3987e5]" },
  PROCESSING: { label: "En préparation", className: "bg-indigo-100 text-indigo-800 dark:bg-[#3987e5]/15 dark:text-[#3987e5]" },
  SHIPPED: { label: "Expédiée", className: "bg-purple-100 text-purple-800 dark:bg-[#9085e9]/15 dark:text-[#9085e9]" },
  DELIVERED: { label: "Livrée", className: "bg-green-100 text-green-800 dark:bg-[#0ca30c]/15 dark:text-[#0ca30c]" },
  CANCELLED: { label: "Annulée", className: "bg-red-100 text-red-800 dark:bg-[#d03b3b]/15 dark:text-[#d03b3b]" },
};

const DELIVERY_STATUS_STYLES = {
  UNASSIGNED: { label: "Non assignée", className: "bg-gray-100 text-gray-800 dark:bg-[#fab219]/15 dark:text-[#fab219]" },
  ASSIGNED: { label: "Assignée", className: "bg-blue-100 text-blue-800 dark:bg-[#3987e5]/15 dark:text-[#3987e5]" },
  IN_TRANSIT: { label: "En transit", className: "bg-purple-100 text-purple-800 dark:bg-[#9085e9]/15 dark:text-[#9085e9]" },
  DELIVERED: { label: "Livrée", className: "bg-green-100 text-green-800 dark:bg-[#0ca30c]/15 dark:text-[#0ca30c]" },
  FAILED: { label: "Échec", className: "bg-red-100 text-red-800 dark:bg-[#d03b3b]/15 dark:text-[#d03b3b]" },
};

function StatusBadge({ status, type = "order" }) {
  const styles = type === "delivery" ? DELIVERY_STATUS_STYLES : ORDER_STATUS_STYLES;
  const { label, className } = styles[status] || { label: status, className: "bg-gray-100 text-gray-800 dark:bg-gray-500/15 dark:text-gray-300" };

  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${className}`}>{label}</span>;
}

export default StatusBadge;
