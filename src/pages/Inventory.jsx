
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

const API_URL = "http://https://zmart-backend-i711.onrender.com/api";

function Inventory() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [stockInProduct, setStockInProduct] = useState(null);
  const [stockOutProduct, setStockOutProduct] = useState(null);

  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch active products from MySQL
  const fetchProducts = async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/products`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch products");
      }

      setProducts(
        (result.products || []).map((item) => ({
          ...item,
          id: item.product_id,
          name: item.product_name,
          category: item.category_name || "—",
          stock: Number(item.quantity || 0),
          minStock: Number(item.min_stock_level || 0),
        }))
      );
    } catch (err) {
      console.error("Inventory fetch error:", err);
      setError(err.message || "Unable to load inventory.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Search products
  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase().trim();

    return (
      product.name?.toLowerCase().includes(searchText) ||
      product.category?.toLowerCase().includes(searchText) ||
      product.sku?.toLowerCase().includes(searchText)
    );
  });

  // Stock IN / OUT API
  const handleStockAdjustment = async (type) => {
    const selectedProduct =
      type === "IN" ? stockInProduct : stockOutProduct;

    const amount = Number(quantity);

    if (!Number.isInteger(amount) || amount <= 0) {
      alert("Please enter a valid whole-number quantity.");
      return;
    }

    if (!reason.trim()) {
      alert("Please enter a reason for stock adjustment.");
      return;
    }

    if (type === "OUT" && amount > selectedProduct.stock) {
      alert("Not enough stock available.");
      return;
    }

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login again.");
      }

      const response = await fetch(`${API_URL}/stock-adjustments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          product_id: selectedProduct.id,
          adjustment_type: type,
          quantity: amount,
          reason: reason.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Stock adjustment failed");
      }

      setStockInProduct(null);
      setStockOutProduct(null);
      setQuantity("");
      setReason("");

      await fetchProducts();

      alert(
        `Stock ${type === "IN" ? "added" : "removed"} successfully! New stock: ${result.new_stock}`
      );
    } catch (err) {
      console.error("Stock adjustment error:", err);
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Statistics
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const lowStock = products.filter(
    (product) =>
      product.stock > 0 &&
      product.stock <= product.minStock
  ).length;

  const outOfStock = products.filter(
    (product) => product.stock === 0
  ).length;

  // Modal close
  const closeModal = () => {
    if (saving) return;

    setStockInProduct(null);
    setStockOutProduct(null);
    setQuantity("");
    setReason("");
  };

  return (
    <div className="space-y-6">

      {/* Header */}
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

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button
            onClick={fetchProducts}
            className="ml-2 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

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
              <Package size={24} className="text-yellow-700" />
            </div>
          </div>
        </div>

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
              <Boxes size={24} className="text-blue-700" />
            </div>
          </div>
        </div>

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
              <AlertTriangle size={24} className="text-orange-700" />
            </div>
          </div>
        </div>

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
              <XCircle size={24} className="text-red-700" />
            </div>
          </div>
        </div>

      </div>

      {/* Search */}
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
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="bg-gray-50">
              <tr className="text-left text-sm text-gray-600">
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => {
                const stock = product.stock;
                const isLow = stock > 0 && stock <= product.minStock;

                return (
                  <tr
                    key={product.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900">
                        {product.name}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      {product.category}
                    </td>

                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900">
                        {stock}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          stock === 0
                            ? "bg-red-100 text-red-700"
                            : isLow
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {stock === 0
                          ? "Out of Stock"
                          : isLow
                          ? "Low Stock"
                          : "In Stock"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => {
                            setStockInProduct(product);
                            setQuantity("");
                            setReason("");
                          }}
                          className="flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-200"
                        >
                          <PackagePlus size={16} />
                          <span>Stock In</span>
                        </button>

                        <button
                          onClick={() => {
                            setStockOutProduct(product);
                            setQuantity("");
                            setReason("");
                          }}
                          disabled={stock === 0}
                          className="flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <PackageMinus size={16} />
                          <span>Stock Out</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {loading && (
          <div className="p-10 text-center text-gray-500">
            Loading inventory...
          </div>
        )}

        {!loading && filteredProducts.length === 0 && (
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

      {/* Stock IN / OUT Modal */}
      {(stockInProduct || stockOutProduct) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {stockInProduct ? "Add Stock" : "Remove Stock"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {(stockInProduct || stockOutProduct).name}
                </p>
              </div>

              <button
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <XCircle size={20} />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Current Stock</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {(stockInProduct || stockOutProduct).stock}
              </p>
            </div>

            <label className="mt-5 block text-sm font-medium text-gray-700">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              max={stockOutProduct?.stock}
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
            />

            <label className="mt-4 block text-sm font-medium text-gray-700">
              Reason
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={
                stockInProduct
                  ? "e.g. New stock received"
                  : "e.g. Damaged or expired items"
              }
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
            />

            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={closeModal}
                disabled={saving}
                className="rounded-xl border border-gray-200 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={() =>
                  handleStockAdjustment(stockInProduct ? "IN" : "OUT")
                }
                disabled={saving}
                className={`rounded-xl px-5 py-2 font-semibold text-white disabled:opacity-50 ${
                  stockInProduct
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                {saving
                  ? "Processing..."
                  : stockInProduct
                  ? "Add Stock"
                  : "Remove Stock"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Inventory;



