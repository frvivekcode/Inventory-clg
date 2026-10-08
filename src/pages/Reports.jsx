import {
  BarChart3,
  ShoppingCart,
  Package,
  TrendingUp,
  IndianRupee,
  AlertTriangle,
  XCircle,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function Reports() {
  // -----------------------------
  // LocalStorage Data
  // -----------------------------
  const sales = JSON.parse(
    localStorage.getItem("sales") || "[]"
  );

  const products = JSON.parse(
    localStorage.getItem("products") || "[]"
  );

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

  const productsSold = sales.reduce(
    (total, sale) =>
      total + Number(sale.quantity || 0),
    0
  );

  // -----------------------------
  // Sales Growth
  // -----------------------------
  const today = new Date();

  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const currentMonthSales = sales
    .filter((sale) => {
      if (!sale.date) return false;

      const date = new Date(sale.date);

      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce(
      (total, sale) =>
        total +
        Number(
          sale.total ||
            sale.amount ||
            0
        ),
      0
    );

  const previousMonthDate = new Date(
    currentYear,
    currentMonth - 1,
    1
  );

  const previousMonthSales = sales
    .filter((sale) => {
      if (!sale.date) return false;

      const date = new Date(sale.date);

      return (
        date.getMonth() ===
          previousMonthDate.getMonth() &&
        date.getFullYear() ===
          previousMonthDate.getFullYear()
      );
    })
    .reduce(
      (total, sale) =>
        total +
        Number(
          sale.total ||
            sale.amount ||
            0
        ),
      0
    );

  let growth = 0;

  if (previousMonthSales > 0) {
    growth =
      ((currentMonthSales -
        previousMonthSales) /
        previousMonthSales) *
      100;
  }

  // -----------------------------
  // Last 7 Days Sales
  // -----------------------------
  const salesChartData = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();

    date.setDate(
      date.getDate() - i
    );

    const dateString =
      date.toISOString().split("T")[0];

    const daySales = sales
      .filter(
        (sale) =>
          sale.date === dateString
      )
      .reduce(
        (total, sale) =>
          total +
          Number(
            sale.total ||
              sale.amount ||
              0
          ),
        0
      );

    salesChartData.push({
      date: date.toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
        }
      ),
      sales: daySales,
    });
  }

  // -----------------------------
  // Top Selling Products
  // -----------------------------
  const productSales = {};

  sales.forEach((sale) => {
    const productName =
      sale.product || "Unknown";

    const quantity =
      Number(sale.quantity || 0);

    productSales[productName] =
      (productSales[productName] || 0) +
      quantity;
  });

  const topProducts = Object.entries(
    productSales
  )
    .map(([name, sales]) => ({
      name,
      sales,
    }))
    .sort(
      (a, b) => b.sales - a.sales
    )
    .slice(0, 5);

  // -----------------------------
  // Inventory Statistics
  // -----------------------------
  const lowStockProducts =
    products.filter(
      (product) =>
        Number(product.stock || 0) > 0 &&
        Number(product.stock || 0) <= 10
    ).length;

  const outOfStockProducts =
    products.filter(
      (product) =>
        Number(product.stock || 0) === 0
    ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Reports
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Analyze your shop performance.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Sales */}
        <div className="rounded-2xl border bg-yellow-50 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Sales
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
                ₹
                {totalSales.toLocaleString(
                  "en-IN"
                )}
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

        {/* Products Sold */}
        <div className="rounded-2xl border bg-green-50 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Products Sold
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
                {productsSold}
              </h2>
            </div>

            <div className="rounded-xl bg-green-500 p-3 text-white">
              <Package size={22} />
            </div>
          </div>
        </div>

        {/* Sales Growth */}
        <div className="rounded-2xl border bg-purple-50 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Sales Growth
              </p>

              <h2
                className={`mt-2 text-2xl font-bold md:text-3xl ${
                  growth >= 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {growth >= 0 ? "+" : ""}
                {growth.toFixed(1)}%
              </h2>
            </div>

            <div className="rounded-xl bg-purple-500 p-3 text-white">
              <TrendingUp size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Sales Overview */}
      <div className="rounded-2xl border bg-white p-4 md:p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            Sales Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Sales for the last 7 days
          </p>
        </div>

        <div className="h-72 w-full md:h-80">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart data={salesChartData}>
              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                tick={{ fontSize: 12 }}
              />

              <Tooltip
                formatter={(value) =>
                  `₹${Number(
                    value
                  ).toLocaleString(
                    "en-IN"
                  )}`
                }
              />

              <Line
                type="monotone"
                dataKey="sales"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Selling Products */}
      <div className="rounded-2xl border bg-white p-4 md:p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            Top Selling Products
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Products with the highest sales quantity
          </p>
        </div>

        {topProducts.length === 0 ? (
          <div className="rounded-xl bg-gray-50 py-12 text-center">
            <BarChart3
              size={40}
              className="mx-auto text-gray-400"
            />

            <p className="mt-3 text-gray-500">
              No sales data available yet.
            </p>
          </div>
        ) : (
          <div className="h-72 w-full md:h-80">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart data={topProducts}>
                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12 }}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={70}
                />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="sales"
                  name="Units Sold"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Inventory Summary */}
      <div className="rounded-2xl border bg-white p-4 md:p-6">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-gray-900">
            Inventory Summary
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Current inventory status
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Total Products */}
          <div className="rounded-xl bg-gray-50 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gray-200 p-2">
                <Package size={20} />
              </div>

              <p className="text-sm font-medium text-gray-500">
                Total Products
              </p>
            </div>

            <p className="mt-4 text-3xl font-bold text-gray-900">
              {products.length}
            </p>
          </div>

          {/* Low Stock */}
          <div className="rounded-xl bg-yellow-50 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-yellow-200 p-2">
                <AlertTriangle
                  size={20}
                />
              </div>

              <p className="text-sm font-medium text-gray-500">
                Low Stock
              </p>
            </div>

            <p className="mt-4 text-3xl font-bold text-yellow-600">
              {lowStockProducts}
            </p>
          </div>

          {/* Out of Stock */}
          <div className="rounded-xl bg-red-50 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-200 p-2">
                <XCircle size={20} />
              </div>

              <p className="text-sm font-medium text-gray-500">
                Out of Stock
              </p>
            </div>

            <p className="mt-4 text-3xl font-bold text-red-600">
              {outOfStockProducts}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;