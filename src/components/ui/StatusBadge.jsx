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

function StatusBadge({ status, type = "order" }) {
  const styles = type === "delivery" ? DELIVERY_STATUS_STYLES : ORDER_STATUS_STYLES;
  const { label, className } = styles[status] || { label: status, className: "bg-gray-100 text-gray-800" };

  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${className}`}>{label}</span>;
}

export default StatusBadge;
