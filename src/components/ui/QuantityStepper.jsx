import { useState } from "react";

function QuantityStepper({ quantity, onChange, min = 1, max = Infinity }) {
  const [showMaxWarning, setShowMaxWarning] = useState(false);
  const atMax = quantity >= max;

  function handleIncrement() {
    if (atMax) {
      setShowMaxWarning(true);
      setTimeout(() => setShowMaxWarning(false), 2500);
      return;
    }
    onChange(quantity + 1);
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onChange(Math.max(min, quantity - 1))}
          className="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100"
        >
          -
        </button>
        <span className="w-8 text-center">{quantity}</span>
        <button
          onClick={handleIncrement}
          className={`w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100 ${
            atMax ? "opacity-40 cursor-not-allowed" : ""
          }`}
        >
          +
        </button>
      </div>
      {showMaxWarning && (
        <p className="text-xs text-red-500 mt-1">
          Stock insuffisant : {max} unité{max > 1 ? "s" : ""} disponible{max > 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}

export default QuantityStepper;
