import { useState } from "react";

function ProductForm({
  product,
  onSave,
  onCancel,
}) {
  const [formData, setFormData] = useState(
    product || {
      name: "",
      category: "Food",
      sku: "",
      stock: "",
      price: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.sku ||
      formData.stock === "" ||
      formData.price === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    onSave({
      ...formData,
      stock: Number(formData.stock),
      price: Number(formData.price),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <div>
        <label className="mb-1 block text-sm font-medium">
          Product Name
        </label>

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
          className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-300"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Category
        </label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full rounded-xl border bg-white px-4 py-3 outline-none"
        >
          <option value="Food">Food</option>
          <option value="Beverages">Beverages</option>
          <option value="Cleaning">Cleaning</option>
          <option value="Personal Care">Personal Care</option>
          <option value="Groceries">Groceries</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          SKU
        </label>

        <input
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          placeholder="Example: MAG001"
          className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-300"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">

        <div>
          <label className="mb-1 block text-sm font-medium">
            Stock
          </label>

          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="0"
            className="w-full rounded-xl border px-4 py-3 outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Price
          </label>

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="₹0"
            className="w-full rounded-xl border px-4 py-3 outline-none"
          />
        </div>

      </div>

      <div className="flex justify-end gap-3 pt-4">

        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border px-5 py-3"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold hover:bg-yellow-300"
        >
          {product ? "Update Product" : "Add Product"}
        </button>

      </div>

    </form>
  );
}

export default ProductForm;