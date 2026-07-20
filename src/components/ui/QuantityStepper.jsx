function QuantityStepper({ quantity, onChange, min = 1, max = Infinity }) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => onChange(Math.max(min, quantity - 1))}
        className="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100"
      >
        -
      </button>
      <span className="w-8 text-center">{quantity}</span>
      <button
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        className="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100 disabled:opacity-40"
      >
        +
      </button>
    </div>
  );
}

export default QuantityStepper;
