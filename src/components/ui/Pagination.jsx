function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="px-3 py-1 rounded border disabled:opacity-40 dark:border-gray-700 dark:text-gray-300"
      >
        Précédent
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`px-3 py-1 rounded border dark:border-gray-700 ${
            p === page
              ? "bg-blue-600 text-white dark:bg-emerald-600 dark:border-emerald-600"
              : "hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          }`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className="px-3 py-1 rounded border disabled:opacity-40 dark:border-gray-700 dark:text-gray-300"
      >
        Suivant
      </button>
    </div>
  );
}

export default Pagination;
