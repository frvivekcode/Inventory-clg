function SupplierDetails({
  supplier,
  isOpen,
  onClose,
}) {
  if (!isOpen || !supplier) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            Supplier Details
          </h2>

          <button
            onClick={onClose}
            className="text-2xl text-gray-500"
          >
            ×
          </button>

        </div>

        <div className="space-y-4">

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Name</span>
            <span className="font-medium">
              {supplier.name}
            </span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Phone</span>
            <span>{supplier.phone}</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Email</span>
            <span>{supplier.email}</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Products</span>
            <span>{supplier.products}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Status</span>
            <span className="text-green-600">
              {supplier.status}
            </span>
          </div>

        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-yellow-400 py-3 font-semibold"
        >
          Close
        </button>

      </div>

    </div>
  );
}

export default SupplierDetails;