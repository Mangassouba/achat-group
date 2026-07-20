function Pagination({ page, totalPages, onPageChange, dark = false }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const baseBtn = dark
    ? "px-3 py-1 rounded border border-gray-700 text-gray-300 disabled:opacity-40"
    : "px-3 py-1 rounded border disabled:opacity-40";
  const activeBtn = dark ? "bg-emerald-600 border-emerald-600 text-white" : "bg-blue-600 text-white";
  const idleBtn = dark ? "hover:bg-gray-800" : "hover:bg-gray-100";

  return (
    <div className="flex justify-center gap-2 mt-8">
      <button onClick={() => onPageChange(page - 1)} disabled={page <= 1} className={baseBtn}>
        Précédent
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`px-3 py-1 rounded border ${dark ? "border-gray-700 text-gray-300" : ""} ${p === page ? activeBtn : idleBtn}`}
        >
          {p}
        </button>
      ))}
      <button onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} className={baseBtn}>
        Suivant
      </button>
    </div>
  );
}

export default Pagination;
