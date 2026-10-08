import { Eye, Trash2 } from "lucide-react";

function SalesTable({
  sales,
  onView,
  onDelete,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">

      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-50">

            <tr className="text-sm text-gray-500">

              <th className="px-6 py-4">#</th>
              <th className="px-6 py-4">Invoice</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Items</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Payment</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {sales.length === 0 ? (

              <tr>

                <td
                  colSpan="9"
                  className="py-10 text-center text-gray-500"
                >
                  No sales found.
                </td>

              </tr>

            ) : (

              sales.map((sale, index) => (

                <tr
                  key={sale.id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="px-6 py-4">
                    {index + 1}
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    {sale.invoice}
                  </td>

                  <td className="px-6 py-4">
                    {sale.customer}
                  </td>

                  <td className="px-6 py-4 text-gray-500">
                    {sale.date}
                  </td>

                  <td className="px-6 py-4">
                    {sale.items}
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    ₹{sale.total.toLocaleString()}
                  </td>

                  <td className="px-6 py-4">
                    {sale.payment}
                  </td>

                  <td className="px-6 py-4">

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-600">
                      {sale.status}
                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <div className="flex gap-2">

                      <button
                        onClick={() => onView(sale)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => onDelete(sale.id)}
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

export default SalesTable;