import { Eye, Pencil, Trash2 } from "lucide-react";

function SupplierTable({
  suppliers,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-50">
            <tr className="text-sm text-gray-500">
              <th className="px-6 py-4">#</th>
              <th className="px-6 py-4">Supplier</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Products</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {suppliers.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="py-10 text-center text-gray-500"
                >
                  No suppliers found.
                </td>
              </tr>
            ) : (
              suppliers.map((supplier, index) => (
                <tr
                  key={supplier.id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="px-6 py-4">
                    {index + 1}
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    {supplier.name}
                  </td>

                  <td className="px-6 py-4">
                    {supplier.phone}
                  </td>

                  <td className="px-6 py-4 text-gray-500">
                    {supplier.email}
                  </td>

                  <td className="px-6 py-4">
                    {supplier.products}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-600">
                      {supplier.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex gap-2">

                      <button
                        onClick={() => onView(supplier)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => onEdit(supplier)}
                        className="rounded-lg bg-yellow-50 p-2 text-yellow-600"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => onDelete(supplier.id)}
                        className="rounded-lg bg-red-50 p-2 text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default SupplierTable;