function RecentProducts({ products }) {
  const recentProducts = [...products]
    .slice(-5)
    .reverse();

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">

      <div className="mb-5 flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Recent Products
          </h2>

         <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Recently added products
          </p>
        </div>

      </div>

      {recentProducts.length === 0 ? (
        <div className="py-10 text-center text-gray-500">
          No products available.
        </div>
      ) : (
        <div className="space-y-3">

          {recentProducts.map((product) => {

            const stock =
              Number(product.stock || 0);

            return (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-xl bg-gray-50 p-4"
              >

                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {product.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    {product.category}
                  </p>
                </div>

                <div className="text-right">

                  <p className="font-semibold">
                    ₹
                    {Number(
                      product.price || 0
                    ).toLocaleString("en-IN")}
                  </p>

                  <p
                    className={`text-sm ${
                      stock <= 10
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    Stock: {stock}
                  </p>

                </div>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default RecentProducts;