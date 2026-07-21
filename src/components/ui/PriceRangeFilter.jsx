function PriceRangeFilter({ minPrice, maxPrice, onChange }) {
  return (
    <div>
      <h3 className="font-semibold text-sm text-gray-700 mb-2">Prix</h3>
      <div className="flex gap-2 items-center">
        <input
          type="number"
          min="0"
          placeholder="Min"
          value={minPrice}
          onChange={(e) => onChange({ minPrice: e.target.value, maxPrice })}
          className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <span className="text-gray-400">–</span>
        <input
          type="number"
          min="0"
          placeholder="Max"
          value={maxPrice}
          onChange={(e) => onChange({ minPrice, maxPrice: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
    </div>
  );
}

export default PriceRangeFilter;
