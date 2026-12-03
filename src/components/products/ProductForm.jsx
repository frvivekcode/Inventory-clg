
import { useEffect, useState } from "react";

function ProductForm({
  product,
  categories = [],
  suppliers = [],
  onSave,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    product_name: "",
    sku: "",
    category_id: "",
    supplier_id: "",
    purchase_price: "",
    selling_price: "",
    quantity: "",
    min_stock_level: "",
  });

  const [saving, setSaving] = useState(false);

  // Load product details when editing
  useEffect(() => {
    if (product) {
      setFormData({
        product_name: product.product_name || product.name || "",
        sku: product.sku || "",
        category_id: String(product.category_id || ""),
        supplier_id: String(product.supplier_id || ""),
        purchase_price: product.purchase_price ?? "",
        selling_price: product.selling_price ?? product.price ?? "",
        quantity: product.quantity ?? product.stock ?? "",
        min_stock_level: product.min_stock_level ?? "",
      });
    } else {
      setFormData({
        product_name: "",
        sku: "",
        category_id: "",
        supplier_id: "",
        purchase_price: "",
        selling_price: "",
        quantity: "",
        min_stock_level: "",
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.product_name.trim() ||
      !formData.sku.trim() ||
      !formData.category_id ||
      !formData.supplier_id ||
      formData.purchase_price === "" ||
      formData.selling_price === "" ||
      formData.quantity === "" ||
      formData.min_stock_level === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    const purchasePrice = Number(formData.purchase_price);
    const sellingPrice = Number(formData.selling_price);
    const quantity = Number(formData.quantity);
    const minStock = Number(formData.min_stock_level);

    if (
      !Number.isFinite(purchasePrice) ||
      !Number.isFinite(sellingPrice) ||
      !Number.isInteger(quantity) ||
      !Number.isInteger(minStock) ||
      purchasePrice < 0 ||
      sellingPrice < 0 ||
      quantity < 0 ||
      minStock < 0
    ) {
      alert("Enter valid non-negative prices and whole-number stock values.");
      return;
    }

    const payload = {
      product_name: formData.product_name.trim(),
      sku: formData.sku.trim(),
      category_id: Number(formData.category_id),
      supplier_id: Number(formData.supplier_id),
      purchase_price: purchasePrice,
      selling_price: sellingPrice,
      quantity,
      min_stock_level: minStock,
    };

    try {
      setSaving(true);
      await onSave(payload);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Product Name */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Product Name
        </label>
        <input
          type="text"
          name="product_name"
          value={formData.product_name}
          onChange={handleChange}
          placeholder="Enter product name"
          className={inputClass}
          required
        />
      </div>

      {/* SKU */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          SKU
        </label>
        <input
          type="text"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          placeholder="Enter unique SKU"
          className={inputClass}
          required
        />
      </div>

      {/* Category */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Category
        </label>
        <select
          name="category_id"
          value={formData.category_id}
          onChange={handleChange}
          className={inputClass}
          required
        >
          <option value="">Select Category</option>

          {categories.map((item) => (
            <option
              key={item.category_id}
              value={item.category_id}
            >
              {item.category_name}
            </option>
          ))}
        </select>
      </div>

      {/* Supplier */}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Supplier
        </label>
        <select
          name="supplier_id"
          value={formData.supplier_id}
          onChange={handleChange}
          className={inputClass}
          required
        >
          <option value="">Select Supplier</option>

          {suppliers.map((item) => (
            <option
              key={item.supplier_id}
              value={item.supplier_id}
            >
              {item.supplier_name}
            </option>
          ))}
        </select>
      </div>

      {/* Purchase and Selling Price */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Purchase Price (₹)
          </label>
          <input
            type="number"
            name="purchase_price"
            value={formData.purchase_price}
            onChange={handleChange}
            placeholder="0"
            min="0"
            step="0.01"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Selling Price (₹)
          </label>
          <input
            type="number"
            name="selling_price"
            value={formData.selling_price}
            onChange={handleChange}
            placeholder="0"
            min="0"
            step="0.01"
            className={inputClass}
            required
          />
        </div>
      </div>

      {/* Quantity and Minimum Stock */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Available Stock
          </label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="0"
            min="0"
            step="1"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Minimum Stock
          </label>
          <input
            type="number"
            name="min_stock_level"
            value={formData.min_stock_level}
            onChange={handleChange}
            placeholder="0"
            min="0"
            step="1"
            className={inputClass}
            required
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="flex-1 rounded-xl border border-gray-200 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="flex-1 rounded-xl bg-yellow-400 py-3 font-semibold text-gray-900 transition hover:bg-yellow-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving
            ? "Saving..."
            : product
            ? "Update Product"
            : "Save Product"}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
