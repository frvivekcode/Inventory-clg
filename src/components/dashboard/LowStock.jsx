function LowStockItems({ products }) {
  const lowStockProducts = products
    .filter(
      (product) =>
        Number(product.stock || 0) <= 10
    )
    .slice(0, 5);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">

      <div className="mb-5">

        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Low Stock
        </h2>

       <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Products that need attention
        </p>

      </div>

      {lowStockProducts.length === 0 ? (
        <div className="py-10 text-center text-green-600">
          All products have enough stock 🎉
        </div>
      ) : (
        <div className="space-y-3">

          {lowStockProducts.map((product) => {

            const stock =
              Number(product.stock || 0);

            return (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-xl bg-red-50 p-4"
              >

                <div>
                 <p className="font-semibold text-gray-900 dark:text-white">
                    {product.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    {product.category}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    stock === 0
                      ? "bg-red-200 text-red-700"
                      : "bg-yellow-200 text-yellow-700"
                  }`}
                >
                  {stock === 0
                    ? "Out of Stock"
                    : `${stock} left`}
                </span>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default LowStockItems;