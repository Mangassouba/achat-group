import { useState, useRef } from "react";
import { Trash2, ArrowUpCircle, ArrowDownCircle, UploadCloud } from "lucide-react";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
  useAddProductImageMutation,
  useUploadProductImageMutation,
  useRemoveProductImageMutation,
} from "../../features/products/productsApiSlice.js";
import { useGetCategoriesQuery } from "../../features/categories/categoriesApiSlice.js";
import {
  useGetStockMovementsQuery,
  useCreateStockMovementMutation,
} from "../../features/stockMovements/stockMovementsApiSlice.js";
import Modal from "../../components/ui/Modal.jsx";

const inputClass =
  "w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500";
const labelClass = "block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1";

function StockMovements({ productId, onStockChange }) {
  const { data } = useGetStockMovementsQuery({ productId, limit: 10 });
  const [createMovement, { isLoading: saving }] = useCreateStockMovementMutation();
  const [form, setForm] = useState({ type: "OUT", quantity: "", reason: "" });
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const { stock } = await createMovement({
        productId,
        type: form.type,
        quantity: Number(form.quantity),
        reason: form.reason,
      }).unwrap();
      onStockChange(stock);
      setForm({ type: "OUT", quantity: "", reason: "" });
    } catch (err) {
      setError(err?.data?.message || "Erreur lors de l'enregistrement du mouvement.");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-4">
        <select
          value={form.type}
          onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
          className={inputClass}
        >
          <option value="IN">Entrée</option>
          <option value="OUT">Sortie</option>
        </select>
        <input
          type="number"
          min="1"
          placeholder="Quantité"
          value={form.quantity}
          onChange={(e) => setForm((prev) => ({ ...prev, quantity: e.target.value }))}
          required
          className={inputClass}
        />
        <input
          type="text"
          placeholder="Raison (ex : réapprovisionnement)"
          value={form.reason}
          onChange={(e) => setForm((prev) => ({ ...prev, reason: e.target.value }))}
          required
          className={`sm:col-span-1 ${inputClass}`}
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-emerald-600 text-white rounded-lg px-3 py-2 text-sm font-medium hover:bg-emerald-500 disabled:opacity-60"
        >
          Enregistrer
        </button>
      </form>

      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-3">{error}</p>}

      <ul className="space-y-2 max-h-56 overflow-y-auto">
        {!data?.movements.length && <li className="text-sm text-gray-500 dark:text-gray-400">Aucun mouvement enregistré.</li>}
        {data?.movements.map((m) => (
          <li key={m.id} className="flex items-start gap-2 text-sm border-b border-gray-100 dark:border-gray-800 pb-2">
            {m.type === "IN" ? (
              <ArrowUpCircle size={16} className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
            ) : (
              <ArrowDownCircle size={16} className="text-red-500 dark:text-red-400 mt-0.5 shrink-0" />
            )}
            <div className="flex-1">
              <p className="text-gray-900 dark:text-white">
                {m.type === "IN" ? "+" : "-"}
                {m.quantity} — {m.reason}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {m.previousStock} → {m.newStock} · {new Date(m.createdAt).toLocaleString("fr-FR")}
                {m.createdBy?.fullName ? ` · ${m.createdBy.fullName}` : ""}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function toFormState(product) {
  return {
    name: product?.name ?? "",
    description: product?.description ?? "",
    costPrice: product?.costPrice ?? "",
    price: product?.price ?? "",
    discountPrice: product?.discountPrice ?? "",
    stock: product?.stock ?? "",
    lowStockThreshold: product?.lowStockThreshold ?? 5,
    categoryId: product?.categoryId ?? "",
    isFeatured: product?.isFeatured ?? false,
  };
}

function ProductFormModal({ product, onClose }) {
  const { data: categoriesData } = useGetCategoriesQuery();
  const [createProduct, { isLoading: creating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
  const [addImage] = useAddProductImageMutation();
  const [uploadImage, { isLoading: uploadingImage }] = useUploadProductImageMutation();
  const [removeImage] = useRemoveProductImageMutation();
  const fileInputRef = useRef(null);

  const [currentProduct, setCurrentProduct] = useState(product);
  const [form, setForm] = useState(toFormState(product));
  const [newImageUrl, setNewImageUrl] = useState("");
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState("");

  const isEdit = Boolean(currentProduct);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const payload = {
      ...form,
      costPrice: form.costPrice === "" ? null : Number(form.costPrice),
      price: Number(form.price),
      discountPrice: form.discountPrice === "" ? null : Number(form.discountPrice),
      stock: Number(form.stock),
      lowStockThreshold: form.lowStockThreshold === "" ? 5 : Number(form.lowStockThreshold),
    };

    try {
      if (isEdit) {
        const { product: updated } = await updateProduct({ id: currentProduct.id, ...payload }).unwrap();
        setCurrentProduct(updated);
      } else {
        const { product: created } = await createProduct(payload).unwrap();
        setCurrentProduct(created);
        setForm(toFormState(created));
      }
    } catch (err) {
      setError(err?.data?.message || "Erreur lors de l'enregistrement.");
    }
  }

  async function handleAddImage(e) {
    e.preventDefault();
    if (!newImageUrl || !currentProduct) return;
    setImageError("");
    try {
      const { image } = await addImage({ productId: currentProduct.id, url: newImageUrl }).unwrap();
      setCurrentProduct((prev) => ({ ...prev, images: [...(prev.images || []), image] }));
      setNewImageUrl("");
    } catch (err) {
      setImageError(err?.data?.message || "Erreur lors de l'ajout de l'image.");
    }
  }

  async function handleFileSelected(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !currentProduct) return;
    setImageError("");
    try {
      const { image } = await uploadImage({ productId: currentProduct.id, file }).unwrap();
      setCurrentProduct((prev) => ({ ...prev, images: [...(prev.images || []), image] }));
    } catch (err) {
      setImageError(err?.data?.message || "Erreur lors de l'envoi de l'image.");
    }
  }

  async function handleRemoveImage(imageId) {
    await removeImage({ productId: currentProduct.id, imageId });
    setCurrentProduct((prev) => ({ ...prev, images: prev.images.filter((img) => img.id !== imageId) }));
  }

  return (
    <Modal title={isEdit ? `Modifier ${currentProduct.name}` : "Nouveau produit"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelClass}>Nom</label>
          <input name="name" value={form.name} onChange={handleChange} required className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} required rows={3} className={inputClass} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Prix d'achat (MRU)</label>
            <input type="number" step="1" min="0" name="costPrice" value={form.costPrice} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Prix de vente (MRU)</label>
            <input type="number" step="1" name="price" value={form.price} onChange={handleChange} required className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className={labelClass}>Prix promo (MRU)</label>
            <input type="number" step="1" name="discountPrice" value={form.discountPrice} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Stock</label>
            {isEdit ? (
              <div className={`${inputClass} bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400`}>
                {currentProduct.stock} (voir mouvements ci-dessous)
              </div>
            ) : (
              <input type="number" name="stock" value={form.stock} onChange={handleChange} required className={inputClass} />
            )}
          </div>
          <div>
            <label className={labelClass}>Seuil de stock faible</label>
            <input
              type="number"
              min="0"
              name="lowStockThreshold"
              value={form.lowStockThreshold}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Catégorie</label>
          <select name="categoryId" value={form.categoryId} onChange={handleChange} required className={inputClass}>
            <option value="">Sélectionner…</option>
            {categoriesData?.categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} className="accent-emerald-500" />
          Mettre en avant (produit populaire)
        </label>

        {error && <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={creating || updating}
          className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-500 disabled:opacity-60"
        >
          {isEdit ? "Enregistrer les modifications" : "Créer le produit"}
        </button>
      </form>

      {isEdit && (
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Mouvement de stock</h3>
          <StockMovements
            productId={currentProduct.id}
            onStockChange={(stock) => setCurrentProduct((prev) => ({ ...prev, stock }))}
          />
        </div>
      )}

      {isEdit && (
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Images</h3>
          <div className="flex flex-wrap gap-3 mb-4">
            {currentProduct.images?.map((img) => (
              <div key={img.id} className="relative">
                <img src={img.url} alt="" className="w-20 h-20 object-cover rounded border border-gray-300 dark:border-gray-700" />
                <button
                  onClick={() => handleRemoveImage(img.id)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
          {imageError && <p className="text-red-600 dark:text-red-400 text-sm mb-2">{imageError}</p>}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileSelected}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploadingImage}
            className="w-full mb-3 flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300 rounded-lg px-4 py-3 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 disabled:opacity-60"
          >
            <UploadCloud size={18} />
            {uploadingImage ? "Envoi en cours…" : "Choisir une photo depuis mes fichiers"}
          </button>

          <form onSubmit={handleAddImage} className="flex gap-2">
            <input
              type="url"
              placeholder="Ou coller une URL d'image"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              className={`flex-1 ${inputClass}`}
            />
            <button type="submit" className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600">
              Ajouter
            </button>
          </form>
        </div>
      )}
    </Modal>
  );
}

export default ProductFormModal;
