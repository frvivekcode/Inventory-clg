function SaleDetails({
  sale,
  isOpen,
  onClose,
}) {
  if (!isOpen || !sale) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold">
              Sale Details
            </h2>

            <p className="text-sm text-gray-500">
              {sale.invoice}
            </p>

          </div>

          <button
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-black"
          >
            ×
          </button>

        </div>

        <div className="space-y-4">

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">
              Customer
            </span>

            <span className="font-medium">
              {sale.customer}
            </span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">
              Date
            </span>

            <span>
              {sale.date}
            </span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">
              Items
            </span>

            <span>
              {sale.items}
            </span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">
              Payment
            </span>

            <span>
              {sale.payment}
            </span>
          </div>

          <div className="flex justify-between pt-2">

            <span className="font-semibold">
              Total
            </span>

            <span className="text-xl font-bold">
              ₹{sale.total.toLocaleString()}
            </span>

          </div>

        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-yellow-400 py-3 font-semibold hover:bg-yellow-300"
        >
          Close
        </button>

      </div>

    </div>
  );
}

export default SaleDetails;