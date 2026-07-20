function PriceRangeFilter({ minPrice, maxPrice, onChange }) {
  return (
    <div>
      <h3 className="font-semibold mb-2">Prix</h3>
      <div className="flex gap-2 items-center">
        <input
          type="number"
          min="0"
          placeholder="Min"
          value={minPrice}
          onChange={(e) => onChange({ minPrice: e.target.value, maxPrice })}
          className="w-full border rounded px-2 py-1"
        />
        <span>-</span>
        <input
          type="number"
          min="0"
          placeholder="Max"
          value={maxPrice}
          onChange={(e) => onChange({ minPrice, maxPrice: e.target.value })}
          className="w-full border rounded px-2 py-1"
        />
      </div>
    </div>
  );
}

export default PriceRangeFilter;
