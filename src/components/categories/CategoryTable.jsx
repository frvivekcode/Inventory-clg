import { Pencil, Trash2 } from "lucide-react";

function CategoryTable({
  categories,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-50">
            <tr className="text-sm text-gray-500">

              <th className="px-6 py-4">#</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Products</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>

            </tr>
          </thead>

          <tbody>

            {categories.length === 0 ? (

              <tr>
                <td
                  colSpan="6"
                  className="py-10 text-center text-gray-500"
                >
                  No categories found.
                </td>
              </tr>

            ) : (

              categories.map((category, index) => (

                <tr
                  key={category.id}
                  className="border-t hover:bg-gray-50 transition"
                >

                  <td className="px-6 py-4">
                    {index + 1}
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    {category.name}
                  </td>

                  <td className="px-6 py-4 text-gray-500">
                    {category.description}
                  </td>

                  <td className="px-6 py-4">
                    {category.products}
                  </td>

                  <td className="px-6 py-4">

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-600">
                      {category.status}
                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <div className="flex gap-2">

                      <button
                        onClick={() => onEdit(category)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => onDelete(category.id)}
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

export default CategoryTable;