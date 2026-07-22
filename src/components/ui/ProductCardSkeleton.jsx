function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse">
      <div className="p-4 bg-gray-50 flex justify-center">
        <div className="w-full h-32 sm:h-40 bg-gray-200 rounded-lg" />
      </div>
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-full" />
        <div className="h-3 bg-gray-200 rounded w-2/3" />
        <div className="h-9 bg-gray-200 rounded-lg mt-3" />
      </div>
    </div>
  );
}

export default ProductCardSkeleton;
