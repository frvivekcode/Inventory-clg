import { useEffect, useState } from "react";

function SaleForm({ products, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    customer: "",
    product: "",
    quantity: "",
    price: "",
  });

  const [total, setTotal] = useState(0);

  const selectedProduct = products.find(
    (product) =>
      product.name === formData.product
  );

  // Automatically set price when product changes
  useEffect(() => {
    if (selectedProduct) {
      setFormData((current) => ({
        ...current,
        price: selectedProduct.price || "",
      }));
    }
  }, [selectedProduct]);

  // Calculate total
  useEffect(() => {
    const quantity =
      Number(formData.quantity) || 0;

    const price =
      Number(formData.price) || 0;

    setTotal(quantity * price);
  }, [formData.quantity, formData.price]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.customer.trim()) {
      alert("Please enter customer name.");
      return;
    }

    if (!formData.product) {
      alert("Please select a product.");
      return;
    }

    const quantity = Number(formData.quantity);

    if (quantity <= 0) {
      alert("Please enter a valid quantity.");
      return;
    }

    if (
      selectedProduct &&
      quantity > Number(selectedProduct.stock)
    ) {
      alert(
        `Only ${selectedProduct.stock} items are available.`
      );
      return;
    }

    onSave({
      customer: formData.customer.trim(),
      product: formData.product,
      quantity,
      price: Number(formData.price),
      total,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

        {/* Header */}
        <h2 className="text-2xl font-bold">
          New Sale
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Create a new sale for your customer.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4"
        >

          {/* Customer */}
          <div>
            <label className="mb-1 block text-sm font-medium">
              Customer Name
            </label>

            <input
              type="text"
              name="customer"
              value={formData.customer}
              onChange={handleChange}
              placeholder="Enter customer name"
              className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-300"
            />
          </div>

          {/* Product */}
          <div>
            <label className="mb-1 block text-sm font-medium">
              Product
            </label>

            <select
              name="product"
              value={formData.product}
              onChange={handleChange}
              className="w-full rounded-xl border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-300"
            >
              <option value="">
                Select Product
              </option>

              {products.map((product) => (
                <option
                  key={product.id}
                  value={product.name}
                  disabled={
                    Number(product.stock) === 0
                  }
                >
                  {product.name}{" "}
                  {Number(product.stock) === 0
                    ? "(Out of Stock)"
                    : `(Stock: ${product.stock})`}
                </option>
              ))}
            </select>
          </div>

          {/* Available Stock */}
          {selectedProduct && (
            <div className="rounded-xl bg-blue-50 p-3">

              <div className="flex justify-between">

                <span className="text-sm text-gray-600">
                  Available Stock
                </span>

                <strong>
                  {selectedProduct.stock}
                </strong>

              </div>

            </div>
          )}

          {/* Quantity */}
          <div>
            <label className="mb-1 block text-sm font-medium">
              Quantity
            </label>

            <input
              type="number"
              name="quantity"
              min="1"
              max={
                selectedProduct
                  ? selectedProduct.stock
                  : undefined
              }
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Enter quantity"
              className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-300"
            />
          </div>

          {/* Price */}
          <div>
            <label className="mb-1 block text-sm font-medium">
              Price per Item
            </label>

            <input
              type="number"
              name="price"
              value={formData.price}
              readOnly
              className="w-full rounded-xl border bg-gray-100 px-4 py-3 outline-none"
            />
          </div>

          {/* Total */}
          <div className="rounded-xl bg-gray-100 p-4">

            <div className="flex items-center justify-between">

              <span className="font-medium">
                Total Amount
              </span>

              <span className="text-xl font-bold">
                ₹{total.toLocaleString("en-IN")}
              </span>

            </div>

          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border px-5 py-3 font-medium hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold hover:bg-yellow-300"
            >
              Create Sale
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default SaleForm;