import { Eye, Pencil, Trash2 } from "lucide-react";

function CustomerTable({
  customers,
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
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Purchases</th>
              <th className="px-6 py-4">Total Spent</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {customers.length === 0 ? (

              <tr>

                <td
                  colSpan="8"
                  className="py-10 text-center text-gray-500"
                >
                  No customers found.
                </td>

              </tr>

            ) : (

              customers.map((customer, index) => (

                <tr
                  key={customer.id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="px-6 py-4">
                    {index + 1}
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    {customer.name}
                  </td>

                  <td className="px-6 py-4">
                    {customer.phone}
                  </td>

                  <td className="px-6 py-4 text-gray-500">
                    {customer.email}
                  </td>

                  <td className="px-6 py-4">
                    {customer.purchases}
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    ₹{customer.totalSpent.toLocaleString()}
                  </td>

                  <td className="px-6 py-4">

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-600">
                      {customer.status}
                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <div className="flex gap-2">

                      <button
                        onClick={() => onView(customer)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => onEdit(customer)}
                        className="rounded-lg bg-yellow-50 p-2 text-yellow-600 hover:bg-yellow-100"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => onDelete(customer.id)}
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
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

export default CustomerTable;