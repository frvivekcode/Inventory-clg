import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  IndianRupee,
  ShoppingCart,
  PackageCheck,
} from "lucide-react";

import salesData from "../data/sales.js";
import productsData from "../data/products.js";

import SalesTable from "../components/sales/SalesTable.jsx";
import SaleForm from "../components/sales/SaleForm.jsx";
import SaleDetails from "../components/sales/SaleDetails.jsx";

function Sales() {
  // -----------------------------
  // Sales State
  // -----------------------------
  const [sales, setSales] = useState(() => {
    const savedSales = localStorage.getItem("sales");

    return savedSales ? JSON.parse(savedSales) : salesData;
  });

  // -----------------------------
  // Products / Inventory State
  // -----------------------------
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");

    return savedProducts ? JSON.parse(savedProducts) : productsData;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedSale, setSelectedSale] = useState(null);

  // -----------------------------
  // Save Sales
  // -----------------------------
  useEffect(() => {
    localStorage.setItem("sales", JSON.stringify(sales));
  }, [sales]);

  // -----------------------------
  // Save Products
  // -----------------------------
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // -----------------------------
  // Search Sales
  // -----------------------------
  const filteredSales = sales.filter((sale) => {
    const searchText = search.toLowerCase();

    return (
      String(sale.id || "")
        .toLowerCase()
        .includes(searchText) ||
      String(sale.customer || "")
        .toLowerCase()
        .includes(searchText) ||
      String(sale.product || "")
        .toLowerCase()
        .includes(searchText)
    );
  });

  // -----------------------------
  // Add Sale
  // -----------------------------
  const handleAddSale = () => {
    setShowForm(true);
  };

  // -----------------------------
  // Create Sale
  // -----------------------------
  const handleSaveSale = (saleData) => {
    const productName = String(saleData.product || "").trim();

    const quantity = Number(saleData.quantity || 0);

    // Find product
    const productIndex = products.findIndex(
      (product) =>
        String(product.name || "").toLowerCase() ===
        productName.toLowerCase()
    );

    // Product not found
    if (productIndex === -1) {
      alert(
        "Product not found. Please select a valid product."
      );
      return;
    }

    const product = products[productIndex];

    // Invalid quantity
    if (quantity <= 0) {
      alert("Please enter a valid quantity.");
      return;
    }

    // Not enough stock
    if (quantity > Number(product.stock || 0)) {
      alert(
        `Not enough stock available.\n\nAvailable stock: ${product.stock}`
      );
      return;
    }

    // -----------------------------
    // Create New Sale
    // -----------------------------
    const newSale = {
      id: `SALE-${Date.now()}`,
      ...saleData,
      product: product.name,
      quantity,
      date: new Date().toISOString().split("T")[0],
    };

    // Add sale
    setSales((currentSales) => [
      ...currentSales,
      newSale,
    ]);

    // -----------------------------
    // Reduce Product Stock
    // -----------------------------
    setProducts((currentProducts) =>
      currentProducts.map((item) => {
        if (item.id !== product.id) {
          return item;
        }

        const newStock =
          Number(item.stock || 0) - quantity;

        return {
          ...item,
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

    setShowForm(false);

    alert("Sale created successfully!");
  };

  // -----------------------------
  // Delete Sale + Restore Stock
  // -----------------------------
  const handleDeleteSale = (id) => {
    const sale = sales.find(
      (item) => item.id === id
    );

    if (!sale) {
      return;
    }

    const confirmDelete = window.confirm(
      "Delete this sale?\n\nThe sold quantity will be added back to inventory."
    );

    if (!confirmDelete) {
      return;
    }

    // Remove sale
    setSales((currentSales) =>
      currentSales.filter(
        (item) => item.id !== id
      )
    );

    // Restore stock
    setProducts((currentProducts) =>
      currentProducts.map((product) => {
        if (
          String(product.name || "").toLowerCase() !==
          String(sale.product || "").toLowerCase()
        ) {
          return product;
        }

        const restoredStock =
          Number(product.stock || 0) +
          Number(sale.quantity || 0);

        return {
          ...product,
          stock: restoredStock,
          status:
            restoredStock === 0
              ? "Out of Stock"
              : restoredStock <= 10
              ? "Low Stock"
              : "In Stock",
        };
      })
    );

    alert("Sale deleted and stock restored.");
  };

  // -----------------------------
  // Statistics
  // -----------------------------
  const totalSales = sales.reduce(
    (total, sale) =>
      total +
      Number(
        sale.total ||
          sale.amount ||
          0
      ),
    0
  );

  const totalOrders = sales.length;

  const totalItems = sales.reduce(
    (total, sale) =>
      total + Number(sale.quantity || 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Sales
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage all sales and orders.
          </p>
        </div>

        <button
          onClick={handleAddSale}
          className="flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-gray-900 transition hover:bg-yellow-500"
        >
          <Plus size={20} />
          New Sale
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Total Sales */}
        <div className="rounded-2xl border bg-yellow-50 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Sales
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
                ₹{totalSales.toLocaleString("en-IN")}
              </h2>
            </div>

            <div className="rounded-xl bg-yellow-400 p-3">
              <IndianRupee size={22} />
            </div>
          </div>
        </div>

        {/* Total Orders */}
        <div className="rounded-2xl border bg-blue-50 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Orders
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
                {totalOrders}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-500 p-3 text-white">
              <ShoppingCart size={22} />
            </div>
          </div>
        </div>

        {/* Items Sold */}
        <div className="rounded-2xl border bg-green-50 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Items Sold
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
                {totalItems}
              </h2>
            </div>

            <div className="rounded-xl bg-green-500 p-3 text-white">
              <PackageCheck size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-2xl border bg-white p-4">
        <div className="relative">
          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search sale, customer or product..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
          />
        </div>
      </div>

      {/* Count */}
      <div className="text-sm text-gray-500">
        Showing{" "}
        <span className="font-semibold text-gray-900">
          {filteredSales.length}
        </span>{" "}
        sales
      </div>

      {/* Sales Table */}
      <SalesTable
        sales={filteredSales}
        onView={setSelectedSale}
        onDelete={handleDeleteSale}
      />

      {/* Sale Form */}
      {showForm && (
        <SaleForm
          products={products}
          onSave={handleSaveSale}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Sale Details */}
      <SaleDetails
        sale={selectedSale}
        isOpen={Boolean(selectedSale)}
        onClose={() => setSelectedSale(null)}
      />
    </div>
  );
}

export default Sales;