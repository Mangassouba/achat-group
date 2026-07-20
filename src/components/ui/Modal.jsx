import { useEffect } from "react";
import { X } from "lucide-react";

function Modal({ title, onClose, children, dark = false }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className={`rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto ${
          dark ? "bg-gray-900 border border-gray-800" : "bg-white"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex justify-between items-center px-6 py-4 border-b ${dark ? "border-gray-800" : ""}`}>
          <h2 className={`font-semibold text-lg ${dark ? "text-white" : ""}`}>{title}</h2>
          <button onClick={onClose} className={dark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-700"}>
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
