function CustomerDetails({
  customer,
  isOpen,
  onClose,
}) {

  if (!isOpen || !customer) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold">
              Customer Details
            </h2>

            <p className="text-sm text-gray-500">
              Customer #{customer.id}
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
              Name
            </span>

            <span className="font-medium">
              {customer.name}
            </span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">
              Phone
            </span>

            <span>
              {customer.phone}
            </span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">
              Email
            </span>

            <span>
              {customer.email}
            </span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">
              Purchases
            </span>

            <span>
              {customer.purchases}
            </span>
          </div>

          <div className="flex justify-between pt-2">

            <span className="font-semibold">
              Total Spent
            </span>

            <span className="text-xl font-bold">
              ₹{customer.totalSpent.toLocaleString()}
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

export default CustomerDetails;