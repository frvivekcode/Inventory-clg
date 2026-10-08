import { useEffect, useState } from "react";
import {
  Search,
  PackagePlus,
  PackageMinus,
  Package,
  Boxes,
  AlertTriangle,
  XCircle,
} from "lucide-react";

import productsData from "../data/products.js";

function Inventory() {
  // =============================
  // Products
  // =============================
  const [products, setProducts] = useState(() => {
    const savedProducts =
      localStorage.getItem("products");

    return savedProducts
      ? JSON.parse(savedProducts)
      : productsData;
  });

  const [search, setSearch] = useState("");

  const [stockInProduct, setStockInProduct] =
    useState(null);

  const [stockOutProduct, setStockOutProduct] =
    useState(null);

  const [quantity, setQuantity] = useState("");

  // =============================
  // Save Products
  // =============================
  useEffect(() => {
    localStorage.setItem(
      "products",
      JSON.stringify(products)
    );
  }, [products]);

  // =============================
  // Search
  // =============================
  const filteredProducts = products.filter(
    (product) => {
      const searchText =
        search.toLowerCase().trim();

      return (
        product.name
          .toLowerCase()
          .includes(searchText) ||
        product.category
          .toLowerCase()
          .includes(searchText)
      );
    }
  );

  // =============================
  // Stock In
  // =============================
  const handleStockIn = () => {
    const amount = Number(quantity);

    if (!amount || amount <= 0) {
      alert("Please enter a valid quantity.");
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.map((product) => {
        if (product.id !== stockInProduct.id) {
          return product;
        }

        const newStock =
          Number(product.stock || 0) + amount;

        return {
          ...product,
          stock: newStock,
          status:
            newStock === 0
              ? "Out of Stock"
              : newStock <= 10
              ? "Low Stock"
              : "In Stock",
        };
      })
    );

    setStockInProduct(null);
    setQuantity("");
  };

  // =============================
  // Stock Out
  // =============================
  const handleStockOut = () => {
    const amount = Number(quantity);

    if (!amount || amount <= 0) {
      alert("Please enter a valid quantity.");
      return;
    }

    if (
      amount >
      Number(stockOutProduct.stock || 0)
    ) {
      alert("Not enough stock available.");
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.map((product) => {
        if (
          product.id !== stockOutProduct.id
        ) {
          return product;
        }

        const newStock =
          Number(product.stock || 0) - amount;

        return {
          ...product,
          stock: newStock,
          status:
            newStock === 0
              ? "Out of Stock"
              : newStock <= 10
              ? "Low Stock"
              : "In Stock",
        };
      })
    );

    setStockOutProduct(null);
    setQuantity("");
  };

  // =============================
  // Statistics
  // =============================
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) =>
      total + Number(product.stock || 0),
    0
  );

  const lowStock = products.filter(
    (product) =>
      Number(product.stock || 0) > 0 &&
      Number(product.stock || 0) <= 10
  ).length;

  const outOfStock = products.filter(
    (product) =>
      Number(product.stock || 0) === 0
  ).length;

  return (
    <div className="space-y-6">

      {/* =============================
          HEADER
      ============================== */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Inventory
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your product stock.
          </p>
        </div>

      </div>

      {/* =============================
          STATISTICS
      ============================== */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Total Products */}
        <div className="rounded-2xl bg-yellow-100 p-5">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Products
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {totalProducts}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-200">
              <Package
                size={24}
                className="text-yellow-700"
              />
            </div>

          </div>

        </div>

        {/* Total Stock */}
        <div className="rounded-2xl bg-blue-100 p-5">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Stock
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {totalStock}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-200">
              <Boxes
                size={24}
                className="text-blue-700"
              />
            </div>

          </div>

        </div>

        {/* Low Stock */}
        <div className="rounded-2xl bg-orange-100 p-5">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-gray-600">
                Low Stock
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {lowStock}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-200">
              <AlertTriangle
                size={24}
                className="text-orange-700"
              />
            </div>

          </div>

        </div>

        {/* Out of Stock */}
        <div className="rounded-2xl bg-red-100 p-5">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-gray-600">
                Out of Stock
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {outOfStock}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-200">
              <XCircle
                size={24}
                className="text-red-700"
              />
            </div>

          </div>

        </div>

      </div>

      {/* =============================
          SEARCH
      ============================== */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4">

        <div className="relative">

          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search product or category..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
          />

        </div>

      </div>

      {/* =============================
          INVENTORY TABLE
      ============================== */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[800px]">

            <thead className="bg-gray-50">

              <tr className="text-left text-sm text-gray-600">

                <th className="px-6 py-4">
                  Product
                </th>

                <th className="px-6 py-4">
                  Category
                </th>

                <th className="px-6 py-4">
                  Stock
                </th>

                <th className="px-6 py-4">
                  Status
                </th>

                <th className="px-6 py-4 text-right">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredProducts.map(
                (product) => {
                  const stock = Number(
                    product.stock || 0
                  );

                  return (
                    <tr
                      key={product.id}
                      className="transition hover:bg-gray-50"
                    >

                      {/* Product */}
                      <td className="px-6 py-4">

                        <div className="font-semibold text-gray-900">
                          {product.name}
                        </div>

                      </td>

                      {/* Category */}
                      <td className="px-6 py-4 text-gray-500">
                        {product.category}
                      </td>

                      {/* Stock */}
                      <td className="px-6 py-4">

                        <span className="font-semibold text-gray-900">
                          {stock}
                        </span>

                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            stock === 0
                              ? "bg-red-100 text-red-700"
                              : stock <= 10
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {stock === 0
                            ? "Out of Stock"
                            : stock <= 10
                            ? "Low Stock"
                            : "In Stock"}
                        </span>

                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">

                        <div className="flex justify-end gap-2">

                          <button
                            onClick={() => {
                              setStockInProduct(
                                product
                              );
                              setQuantity("");
                            }}
                            className="flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-200"
                          >
                            <PackagePlus
                              size={16}
                            />

                            <span>
                              Stock In
                            </span>
                          </button>

                          <button
                            onClick={() => {
                              setStockOutProduct(
                                product
                              );
                              setQuantity("");
                            }}
                            disabled={stock === 0}
                            className="flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <PackageMinus
                              size={16}
                            />

                            <span>
                              Stock Out
                            </span>
                          </button>

                        </div>

                      </td>

                    </tr>
                  );
                }
              )}

            </tbody>

          </table>

        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="p-10 text-center">

            <Package
              size={40}
              className="mx-auto mb-3 text-gray-300"
            />

            <p className="font-medium text-gray-600">
              No products found
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Try a different search term.
            </p>

          </div>
        )}

      </div>

      {/* =============================
          STOCK IN MODAL
      ============================== */}
      {stockInProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="flex items-start justify-between">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Add Stock
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {stockInProduct.name}
                </p>
              </div>

              <button
                onClick={() => {
                  setStockInProduct(null);
                  setQuantity("");
                }}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>

            </div>

            <div className="mt-5 rounded-xl bg-gray-50 p-4">

              <p className="text-sm text-gray-500">
                Current Stock
              </p>

              <p className="mt-1 text-2xl font-bold text-gray-900">
                {stockInProduct.stock}
              </p>

            </div>

            <label className="mt-5 block text-sm font-medium text-gray-700">
              Quantity
            </label>

            <input
              type="number"
              min="1"
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) =>
                setQuantity(e.target.value)
              }
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
            />

            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              <button
                onClick={() => {
                  setStockInProduct(null);
                  setQuantity("");
                }}
                className="rounded-xl border border-gray-200 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleStockIn}
                className="rounded-xl bg-green-500 px-5 py-2 font-semibold text-white hover:bg-green-600"
              >
                Add Stock
              </button>

            </div>

          </div>

        </div>
      )}

      {/* =============================
          STOCK OUT MODAL
      ============================== */}
      {stockOutProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="flex items-start justify-between">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Remove Stock
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {stockOutProduct.name}
                </p>
              </div>

              <button
                onClick={() => {
                  setStockOutProduct(null);
                  setQuantity("");
                }}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>

            </div>

            <div className="mt-5 rounded-xl bg-gray-50 p-4">

              <p className="text-sm text-gray-500">
                Current Stock
              </p>

              <p className="mt-1 text-2xl font-bold text-gray-900">
                {stockOutProduct.stock}
              </p>

            </div>

            <label className="mt-5 block text-sm font-medium text-gray-700">
              Quantity
            </label>

            <input
              type="number"
              min="1"
              max={stockOutProduct.stock}
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) =>
                setQuantity(e.target.value)
              }
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
            />

            <p className="mt-2 text-xs text-gray-400">
              Maximum available:{" "}
              {stockOutProduct.stock}
            </p>

            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              <button
                onClick={() => {
                  setStockOutProduct(null);
                  setQuantity("");
                }}
                className="rounded-xl border border-gray-200 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleStockOut}
                className="rounded-xl bg-red-500 px-5 py-2 font-semibold text-white hover:bg-red-600"
              >
                Remove Stock
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Inventory;