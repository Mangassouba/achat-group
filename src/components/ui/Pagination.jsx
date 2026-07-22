const DEFAULT_PAGE_SIZES = [10, 25, 50];

function Pagination({ page, totalPages, onPageChange, pageSize, onPageSizeChange, pageSizeOptions = DEFAULT_PAGE_SIZES }) {
  const showPageSize = Boolean(pageSize && onPageSizeChange);
  if (totalPages <= 1 && !showPageSize) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div
      className={`flex flex-col sm:flex-row items-center gap-4 mt-8 ${
        showPageSize ? "justify-between" : "justify-center"
      }`}
    >
      {showPageSize && (
        <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          Par page :
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      )}

      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center gap-2">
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
      )}
    </div>
  );
}

export default Pagination;
