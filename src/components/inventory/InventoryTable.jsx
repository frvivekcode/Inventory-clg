import { ArrowDown, ArrowUp } from "lucide-react";

function InventoryTable({
  inventory,
  onStockIn,
  onStockOut,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">

      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-50">

            <tr className="text-sm text-gray-500">

              <th className="px-6 py-4">
                #
              </th>

              <th className="px-6 py-4">
                Product
              </th>

              <th className="px-6 py-4">
                SKU
              </th>

              <th className="px-6 py-4">
                Category
              </th>

              <th className="px-6 py-4">
                Current Stock
              </th>

              <th className="px-6 py-4">
                Min Stock
              </th>

              <th className="px-6 py-4">
                Status
              </th>

              <th className="px-6 py-4">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {inventory.length === 0 ? (

              <tr>

                <td
                  colSpan="8"
                  className="py-10 text-center text-gray-500"
                >
                  No inventory items found.
                </td>

              </tr>

            ) : (

              inventory.map((item, index) => (

                <tr
                  key={item.id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="px-6 py-4">
                    {index + 1}
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    {item.product}
                  </td>

                  <td className="px-6 py-4 text-gray-500">
                    {item.sku}
                  </td>

                  <td className="px-6 py-4 text-gray-500">
                    {item.category}
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    {item.stock} {item.unit}
                  </td>

                  <td className="px-6 py-4">
                    {item.minStock}
                  </td>

                  <td className="px-6 py-4">

                    <span
                      className={
                        item.stock <= item.minStock
                          ? "rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-600"
                          : "rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-600"
                      }
                    >
                      {item.stock <= item.minStock
                        ? "Low Stock"
                        : "In Stock"}
                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <div className="flex gap-2">

                      <button
                        onClick={() => onStockIn(item)}
                        className="flex items-center gap-1 rounded-lg bg-green-50 px-3 py-2 text-green-600 hover:bg-green-100"
                      >
                        <ArrowDown size={16} />
                        In
                      </button>

                      <button
                        onClick={() => onStockOut(item)}
                        className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-red-600 hover:bg-red-100"
                      >
                        <ArrowUp size={16} />
                        Out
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

export default InventoryTable;