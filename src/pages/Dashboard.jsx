
import { useEffect, useState } from "react";

import {
  Package,
  ShoppingCart,
  AlertTriangle,
  Users,
  Calendar,
  ArrowUpRight,
} from "lucide-react";

import StatCard from "../components/dashboard/StatCard.jsx";
import QuickActions from "../components/dashboard/QuickActions.jsx";
import SalesChart from "../components/dashboard/SalesChart.jsx";
import RecentProducts from "../components/dashboard/RecentProducts.jsx";
import LowStockItems from "../components/dashboard/LowStock.jsx";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products") || "[]")
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard data from backend
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://https://zmart-backend-i711.onrender.com/api/dashboard",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Dashboard data failed");
        }

        setDashboard(result.dashboard);

        // Convert backend low-stock data to component format
        setProducts((previousProducts) => {
          const backendLowStock = result.dashboard.lowStockItems.map(
            (product) => ({
              ...product,
              stock: product.quantity,
            })
          );

          return previousProducts;
        });
      } catch (err) {
        console.error("Dashboard Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const formattedDate = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const sales = (dashboard?.recentSales || []).map((sale) => ({
    ...sale,
    total: Number(sale.total_amount),
    amount: Number(sale.total_amount),
  }));

  const lowStockProducts = (dashboard?.lowStockItems || []).map(
    (product) => ({
      ...product,
      stock: product.quantity,
    })
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#dedede] flex items-center justify-center">
        <p className="font-semibold text-gray-700">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#dedede] flex items-center justify-center">
        <p className="font-semibold text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#dedede] px-4 py-8 sm:px-6 lg:px-10 text-gray-900 antialiased selection:bg-[#F42C37] selection:text-white">

      <div className="mx-auto max-w-7xl">

        {/* HERO SECTION */}
        <section
          className="relative mb-8 h-[160px] overflow-hidden rounded-3xl bg-[#dedede] text-white"
          style={{ paddingLeft: "20px", paddingRight: "20px" }}
        >
          <span className="pointer-events-none absolute -bottom-5 right-6 select-none font-black uppercase tracking-tighter text-white/[0.04] text-8xl md:text-9xl">
            SHOP
          </span>

          <div className="relative z-10 flex h-full items-center justify-between">
            <div>
              <h1 className="font-['Helvetica','Arial',sans-serif] text-2xl font-black tracking-tight text-black sm:text-4xl md:text-5xl">
                Welcome Back 👋
              </h1>
            </div>

            <div className="mr-[10px] flex items-center gap-2.5 rounded-full bg-[#dedede] px-7 py-3 text-sm font-semibold tracking-wide text-black border border-white/70 shadow-[3px_3px_7px_rgba(120,120,120,0.35),-3px_-3px_7px_rgba(255,255,255,0.9)]">
              <Calendar className="h-4 w-4 text-black" />
              <span>{formattedDate}</span>
            </div>
          </div>
        </section>

        {/* STATS GRID */}
        <section className="pb-[10px]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              title="Total Products"
              value={dashboard.totalProducts.toLocaleString("en-IN")}
              subtitle="Catalog Inventory"
              watermark="STOCK"
              icon={Package}
              theme="dark"
            />

            <StatCard
              title="Total Sales"
              value={`₹${Number(dashboard.totalRevenue).toLocaleString("en-IN")}`}
              subtitle={`${dashboard.totalSales} Transactions`}
              watermark="SALES"
              icon={ShoppingCart}
              theme="yellow"
            />

            <StatCard
              title="Low Stock"
              value={dashboard.lowStockProducts.toLocaleString("en-IN")}
              subtitle="Needs Attention"
              watermark="ALERT"
              icon={AlertTriangle}
              theme="red"
            />

            <StatCard
              title="Customers"
              value={dashboard.totalCustomers.toLocaleString("en-IN")}
              subtitle="Active Accounts"
              watermark="USERS"
              icon={Users}
              theme="blue"
            />

          </div>
        </section>

        {/* ANALYTICS & QUICK ACTIONS */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          <div className="flex flex-col rounded-3xl bg-[#DEDEDE] p-6 sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-900"></h3>
                <p className="text-xs text-gray-400"></p>
              </div>

              <span className="rounded-full bg-gray-100 p-2 text-gray-600">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="flex-1">
              <QuickActions />
            </div>
          </div>

          <div className="flex flex-col rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-7 xl:col-span-2">
            <div className="mb-5">
              <h3 className="text-base font-bold text-gray-900">
                Revenue Flow
              </h3>
              <p className="text-xs text-gray-400">
                Earnings breakdown & trajectories
              </p>
            </div>

            <div className="flex-1 min-h-[300px]">
              <SalesChart sales={sales} />
            </div>
          </div>

        </section>

        {/* PRODUCTS & INVENTORY */}
        <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">

          <div className="flex flex-col rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-7 xl:col-span-2">
            <div className="mb-5">
              <h3 className="text-base font-bold text-gray-900">
                Recent Products
              </h3>
              <p className="text-xs text-gray-400">
                Latest additions to your store catalog
              </p>
            </div>

            <div className="flex-1">
              <RecentProducts products={products} />
            </div>
          </div>

          <div className="flex flex-col rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-7">
            <div className="mb-5">
              <h3 className="text-base font-bold text-gray-900">
                Stock Alerts
              </h3>
              <p className="text-xs text-gray-400">
                Items nearing out-of-stock limit
              </p>
            </div>

            <div className="flex-1">
              <LowStockItems products={lowStockProducts} />
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}

export default Dashboard;
