function StockOutModal({
  isOpen,
  item,
  onSave,
  onClose,
}) {
  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const quantity = Number(
      formData.get("quantity")
    );

    if (!quantity || quantity <= 0) {
      alert("Enter a valid quantity");
      return;
    }

    if (quantity > item.stock) {
      alert("Not enough stock available");
      return;
    }

    onSave(quantity);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold">
              Stock Out
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {item?.product}
            </p>

          </div>

          <button
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-black"
          >
            ×
          </button>

        </div>

        <div className="mb-4 rounded-xl bg-gray-50 p-4">

          <p className="text-sm text-gray-500">
            Available Stock
          </p>

          <p className="text-2xl font-bold">
            {item?.stock} {item?.unit}
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="mb-1 block text-sm font-medium">
              Quantity
            </label>

            <input
              type="number"
              name="quantity"
              min="1"
              max={item?.stock}
              placeholder="Enter quantity"
              className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-red-300"
            />

          </div>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border px-5 py-3"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600"
            >
              Remove Stock
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default StockOutModal;