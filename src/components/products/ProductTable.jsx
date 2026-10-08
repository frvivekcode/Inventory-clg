import { Pencil, Trash2, Package } from "lucide-react";

function ProductTable({
  products,
  onEdit,
  onDelete,
}) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white">
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[750px]">
          <thead>
            <tr className="border-b bg-gray-50 text-left">
              <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                Product
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                Category
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                Price
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                Stock
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                Status
              </th>

              <th className="px-5 py-4 text-right text-sm font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-5 py-12 text-center"
                >
                  <Package
                    size={40}
                    className="mx-auto text-gray-300"
                  />

                  <p className="mt-3 font-medium text-gray-500">
                    No products found
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    Try changing your search or category filter.
                  </p>
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const stock = Number(
                  product.stock || 0
                );

                const status =
                  stock === 0
                    ? "Out of Stock"
                    : stock <= 10
                    ? "Low Stock"
                    : "In Stock";

                return (
                  <tr
                    key={product.id}
                    className="border-b last:border-b-0 hover:bg-gray-50"
                  >
                    {/* Product */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                          <Package size={20} />
                        </div>

                        <div>
                          <p className="font-semibold text-gray-900">
                            {product.name}
                          </p>

                          <p className="text-xs text-gray-400">
                            ID: {product.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {product.category || "—"}
                    </td>

                    {/* Price */}
                    <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                      ₹
                      {Number(
                        product.price || 0
                      ).toLocaleString("en-IN")}
                    </td>

                    {/* Stock */}
                    <td className="px-5 py-4">
                      <span className="font-semibold text-gray-900">
                        {stock}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          status === "In Stock"
                            ? "bg-green-100 text-green-700"
                            : status === "Low Stock"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() =>
                            onEdit(product)
                          }
                          className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                          title="Edit Product"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() =>
                            onDelete(product.id)
                          }
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                          title="Delete Product"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 p-3 md:hidden">
        {products.length === 0 ? (
          <div className="py-10 text-center">
            <Package
              size={40}
              className="mx-auto text-gray-300"
            />

            <p className="mt-3 font-medium text-gray-500">
              No products found
            </p>
          </div>
        ) : (
          products.map((product) => {
            const stock = Number(
              product.stock || 0
            );

            const status =
              stock === 0
                ? "Out of Stock"
                : stock <= 10
                ? "Low Stock"
                : "In Stock";

            return (
              <div
                key={product.id}
                className="rounded-xl border border-gray-200 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                      <Package size={20} />
                    </div>

                    <div>
                      <p className="font-semibold text-gray-900">
                        {product.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {product.category || "No category"}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      status === "In Stock"
                        ? "bg-green-100 text-green-700"
                        : status === "Low Stock"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">
                      Price
                    </p>

                    <p className="mt-1 font-semibold text-gray-900">
                      ₹
                      {Number(
                        product.price || 0
                      ).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">
                      Stock
                    </p>

                    <p className="mt-1 font-semibold text-gray-900">
                      {stock}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() =>
                      onEdit(product)
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-50 py-2.5 text-sm font-medium text-blue-600"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      onDelete(product.id)
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2.5 text-sm font-medium text-red-600"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default ProductTable;