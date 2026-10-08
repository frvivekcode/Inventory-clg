import {
  Package,
  ShoppingCart,
  AlertTriangle,
  Users,
  Calendar,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import StatCard from "../components/dashboard/StatCard.jsx";
import QuickActions from "../components/dashboard/QuickActions.jsx";
import SalesChart from "../components/dashboard/SalesChart.jsx";
import RecentProducts from "../components/dashboard/RecentProducts.jsx";
import LowStockItems from "../components/dashboard/LowStock.jsx";

function Dashboard() {
  // -----------------------------
  // Data extraction & fallbacks
  // -----------------------------
  const products = JSON.parse(localStorage.getItem("products") || "[]");
  const sales = JSON.parse(localStorage.getItem("sales") || "[]");
  const customers = JSON.parse(localStorage.getItem("customers") || "[]");

  // -----------------------------
  // Computed metrics
  // -----------------------------
  const totalProducts = products.length;

  const totalSales = sales.reduce(
    (total, sale) =>
      total + Number(sale.total || sale.amount || 0),
    0
  );

  const lowStockItems = products.filter(
    (product) => Number(product.stock || 0) <= 10
  ).length;

  const totalCustomers = customers.length;

  const formattedDate = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#dedede] px-4 py-8 sm:px-6 lg:px-10 text-gray-900 antialiased selection:bg-[#F42C37] selection:text-white">

      <div className="mx-auto max-w-7xl">

        {/* -----------------------------
            1. HERO / BANNER SECTION
        ----------------------------- */}

       <section
  className="relative mb-8 h-[160px] overflow-hidden rounded-3xl bg-[#dedede] text-white"
  style={{
    paddingLeft: "20px",
    paddingRight: "20px",
  }}
>
  {/* Background Watermark */}
  <span className="pointer-events-none absolute -bottom-5 right-6 select-none font-black uppercase tracking-tighter text-white/[0.04] text-8xl md:text-9xl">
    SHOP
  </span>

  {/* Main Content */}
  <div className="relative z-10 flex h-full items-center justify-between">

    {/* Welcome Text */}
    <div>
      <h1 className="font-['Helvetica','Arial',sans-serif] text-2xl font-black tracking-tight text-black sm:text-4xl md:text-5xl">
        Welcome Back 👋
      </h1>
    </div>

    {/* Neumorphic Date */}
    <div
      className="
        mr-[10px]
        flex items-center gap-2.5
        rounded-full
        bg-[#dedede]
        px-7 py-3
        text-sm font-semibold tracking-wide text-black
        border border-white/70
        shadow-[
          3px_3px_7px_rgba(120,120,120,0.35),
          -3px_-3px_7px_rgba(255,255,255,0.9)
        ]
      "
    >
      <Calendar className="h-4 w-4 text-black" />
      <span>{formattedDate}</span>
    </div>

  </div>
</section>


        {/* -----------------------------
            2. COLOR-BLOCK STATS GRID
        ----------------------------- */}

        <section className="pb-[10px]">

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {/* Green Card */}
            <StatCard
              title="Total Products"
              value={totalProducts.toLocaleString("en-IN")}
              subtitle="Catalog Inventory"
              watermark="STOCK"
              icon={Package}
              theme="dark"
            />

            {/* Yellow Card */}
            <StatCard
              title="Total Sales"
              value={`₹${totalSales.toLocaleString("en-IN")}`}
              subtitle="Gross Earnings"
              watermark="SALES"
              icon={ShoppingCart}
              theme="yellow"
            />

            {/* Red Card */}
            <StatCard
              title="Low Stock"
              value={lowStockItems.toLocaleString("en-IN")}
              subtitle="Needs Attention"
              watermark="ALERT"
              icon={AlertTriangle}
              theme="red"
            />

            {/* Blue Card */}
            <StatCard
              title="Customers"
              value={totalCustomers.toLocaleString("en-IN")}
              subtitle="Active Accounts"
              watermark="USERS"
              icon={Users}
              theme="blue"
            />

          </div>
        </section>


        {/* -----------------------------
            3. ANALYTICS & QUICK ACTIONS
        ----------------------------- */}

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Quick Actions Panel */}
          <div className="flex flex-col rounded-3xl  bg-[#DEDEDE] p-6  sm:p-7">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <h3 className="text-base font-bold text-gray-900">
                   
                </h3>

                <p className="text-xs text-gray-400">
                   
                </p>
              </div>

              <span className="rounded-full bg-gray-100 p-2 text-gray-600">
                <ArrowUpRight className="h-4 w-4" />
              </span>

            </div>

            <div className="flex-1">
              <QuickActions />
            </div>

          </div>


          {/* Sales Chart Panel */}
          <div className="flex flex-col rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-7 xl:col-span-2">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Revenue Flow
                </h3>

                <p className="text-xs text-gray-400">
                  Earnings breakdown & trajectories
                </p>
              </div>

            </div>

            <div className="flex-1 min-h-[300px]">
              <SalesChart sales={sales} />
            </div>

          </div>

        </section>


        {/* -----------------------------
            4. PRODUCTS & CRITICAL INVENTORY
        ----------------------------- */}

        <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Recent Products Feed */}
          <div className="flex flex-col rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-7 xl:col-span-2">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Recent Products
                </h3>

                <p className="text-xs text-gray-400">
                  Latest additions to your store catalog
                </p>
              </div>

            </div>

            <div className="flex-1">
              <RecentProducts products={products} />
            </div>

          </div>


          {/* Low Stock Alerts */}
          <div className="flex flex-col rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-7">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Stock Alerts
                </h3>

                <p className="text-xs text-gray-400">
                  Items nearing out-of-stock limit (≤ 10)
                </p>
              </div>

            </div>

            <div className="flex-1">
              <LowStockItems products={products} />
            </div>

          </div>

        </section>

      </div>
    </div>
  );
}

export default Dashboard;