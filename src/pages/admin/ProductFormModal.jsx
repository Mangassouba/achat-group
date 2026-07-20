import { useState } from "react";
import { Trash2 } from "lucide-react";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
  useAddProductImageMutation,
  useRemoveProductImageMutation,
} from "../../features/products/productsApiSlice.js";
import { useGetCategoriesQuery } from "../../features/categories/categoriesApiSlice.js";
import Modal from "../../components/ui/Modal.jsx";

function toFormState(product) {
  return {
    name: product?.name ?? "",
    description: product?.description ?? "",
    price: product?.price ?? "",
    discountPrice: product?.discountPrice ?? "",
    stock: product?.stock ?? "",
    categoryId: product?.categoryId ?? "",
    isFeatured: product?.isFeatured ?? false,
  };
}

function ProductFormModal({ product, onClose }) {
  const { data: categoriesData } = useGetCategoriesQuery();
  const [createProduct, { isLoading: creating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
  const [addImage] = useAddProductImageMutation();
  const [removeImage] = useRemoveProductImageMutation();

  const [currentProduct, setCurrentProduct] = useState(product);
  const [form, setForm] = useState(toFormState(product));
  const [newImageUrl, setNewImageUrl] = useState("");
  const [error, setError] = useState("");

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
      price: Number(form.price),
      discountPrice: form.discountPrice === "" ? null : Number(form.discountPrice),
      stock: Number(form.stock),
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
    const { image } = await addImage({ productId: currentProduct.id, url: newImageUrl }).unwrap();
    setCurrentProduct((prev) => ({ ...prev, images: [...(prev.images || []), image] }));
    setNewImageUrl("");
  }

  async function handleRemoveImage(imageId) {
    await removeImage({ productId: currentProduct.id, imageId });
    setCurrentProduct((prev) => ({ ...prev, images: prev.images.filter((img) => img.id !== imageId) }));
  }

  return (
    <Modal title={isEdit ? `Modifier ${currentProduct.name}` : "Nouveau produit"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
          <input name="name" value={form.name} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={3}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prix (€)</label>
            <input
              type="number"
              step="0.01"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prix promo</label>
            <input
              type="number"
              step="0.01"
              name="discountPrice"
              value={form.discountPrice}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
          <select
            name="categoryId"
            value={form.categoryId}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Sélectionner…</option>
            {categoriesData?.categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
          Mettre en avant (produit populaire)
        </label>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={creating || updating}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-60"
        >
          {isEdit ? "Enregistrer les modifications" : "Créer le produit"}
        </button>
      </form>

      {isEdit && (
        <div className="mt-6 pt-6 border-t">
          <h3 className="font-semibold mb-3">Images</h3>
          <div className="flex flex-wrap gap-3 mb-4">
            {currentProduct.images?.map((img) => (
              <div key={img.id} className="relative">
                <img src={img.url} alt="" className="w-20 h-20 object-cover rounded border" />
                <button
                  onClick={() => handleRemoveImage(img.id)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
          <form onSubmit={handleAddImage} className="flex gap-2">
            <input
              type="url"
              placeholder="URL de l'image"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              className="flex-1 border rounded px-3 py-2"
            />
            <button type="submit" className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900">
              Ajouter
            </button>
          </form>
        </div>
      )}
    </Modal>
  );
}

export default ProductFormModal;
