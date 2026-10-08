import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  AlertTriangle,
  ShoppingCart,
  X,
  Package,
  Users,
  Truck,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);
  const [showNotifications, setShowNotifications] =
    useState(false);

  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem("profile");

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: "Admin",
          email: "admin@myshop.com",
        };
  });

  const [notifications, setNotifications] = useState([]);

  // ==========================================
  // LOAD SEARCH RESULTS
  // ==========================================
  useEffect(() => {
    if (!search.trim()) {
      setSearchResults([]);
      return;
    }

    const products = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    const customers = JSON.parse(
      localStorage.getItem("customers") || "[]"
    );

    const suppliers = JSON.parse(
      localStorage.getItem("suppliers") || "[]"
    );

    const query = search.toLowerCase().trim();

    const results = [];

    // Products
    products
      .filter((product) =>
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(query)
      )
      .slice(0, 4)
      .forEach((product) => {
        results.push({
          id: `product-${product.id}`,
          type: "product",
          name: product.name,
          description: product.category || "Product",
          icon: Package,
          path: "/products",
        });
      });

    // Customers
    customers
      .filter((customer) =>
        `${customer.name} ${customer.phone} ${customer.email}`
          .toLowerCase()
          .includes(query)
      )
      .slice(0, 4)
      .forEach((customer) => {
        results.push({
          id: `customer-${customer.id}`,
          type: "customer",
          name: customer.name,
          description:
            customer.phone || customer.email || "Customer",
          icon: Users,
          path: "/customers",
        });
      });

    // Suppliers
    suppliers
      .filter((supplier) =>
        `${supplier.name} ${supplier.phone} ${supplier.email}`
          .toLowerCase()
          .includes(query)
      )
      .slice(0, 4)
      .forEach((supplier) => {
        results.push({
          id: `supplier-${supplier.id}`,
          type: "supplier",
          name: supplier.name,
          description:
            supplier.phone || supplier.email || "Supplier",
          icon: Truck,
          path: "/suppliers",
        });
      });

    setSearchResults(results);
  }, [search]);

  // ==========================================
  // LOAD NOTIFICATIONS
  // ==========================================
  const loadNotifications = () => {
    const products = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    const sales = JSON.parse(
      localStorage.getItem("sales") || "[]"
    );

    const newNotifications = [];

    products.forEach((product) => {
      const stock = Number(product.stock || 0);

      if (stock === 0) {
        newNotifications.push({
          id: `out-${product.id}`,
          type: "out",
          title: "Out of Stock",
          message: `${product.name} is out of stock`,
          path: "/inventory",
        });
      } else if (stock <= 10) {
        newNotifications.push({
          id: `low-${product.id}`,
          type: "low",
          title: "Low Stock",
          message: `${product.name} — Only ${stock} left`,
          path: "/inventory",
        });
      }
    });

    [...sales]
      .reverse()
      .slice(0, 3)
      .forEach((sale) => {
        newNotifications.push({
          id: `sale-${sale.id}`,
          type: "sale",
          title: "New Sale",
          message: `${sale.product} — ₹${sale.total}`,
          path: "/sales",
        });
      });

    setNotifications(newNotifications);
  };

  // ==========================================
  // PROFILE + NOTIFICATIONS
  // ==========================================
  useEffect(() => {
    const loadData = () => {
      const savedProfile =
        localStorage.getItem("profile");

      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      }

      loadNotifications();
    };

    loadData();

    window.addEventListener("focus", loadData);

    const interval = setInterval(
      loadNotifications,
      2000
    );

    return () => {
      window.removeEventListener(
        "focus",
        loadData
      );

      clearInterval(interval);
    };
  }, []);

  // ==========================================
  // LOGOUT
  // ==========================================
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  // ==========================================
  // SEARCH RESULT CLICK
  // ==========================================
  const handleSearchResult = (result) => {
    navigate(result.path);

    setSearch("");
    setSearchResults([]);
  };

  return (
    <header className="relative z-50 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-6 dark:border-gray-700 dark:bg-gray-900">

      {/* =====================================
          GLOBAL SEARCH
      ===================================== */}
     <div className="relative w-[492px]">

  <Search
    size={20}
    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#172554]"
  />

  <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search products, suppliers, customers..."
    className="h-10 w-full rounded-[14px] border-none bg-[#f1f3f7]  !pl-11 pr-10 text-sm text-gray-700 placeholder:text-gray-500 outline-none transition-all focus:bg-[#eef0f4] focus:ring-0"
  />

  {search && (
    <button
      type="button"
      onClick={() => setSearch("")}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
    >
      <X size={18} />
    </button>
  )}

  {/* SEARCH RESULTS */}
  {search.trim() && (
    <div className="absolute left-0 top-12 z-50 w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

      {searchResults.length === 0 ? (
        <div className="px-5 py-8 text-center">

          <Search
            size={30}
            className="mx-auto mb-2 text-gray-300"
          />

          <p className="font-medium text-gray-700">
            No results found
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Try another product, customer or supplier
          </p>

        </div>
      ) : (
        <div className="max-h-96 overflow-y-auto">

          {searchResults.map((result) => {
            const Icon = result.icon;

            return (
              <button
                key={result.id}
                onClick={() => handleSearchResult(result)}
                className="flex w-full items-center gap-3 border-b px-4 py-3 text-left transition hover:bg-gray-50"
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <p className="truncate font-semibold text-gray-900">
                    {result.name}
                  </p>

                  <p className="truncate text-xs text-gray-500">
                    {result.description}
                  </p>
                </div>

                <span className="ml-auto text-xs capitalize text-gray-400">
                  {result.type}
                </span>

              </button>
            );
          })}

        </div>
      )}

    </div>
  )}

</div>

      {/* =====================================
          RIGHT SIDE
      ===================================== */}
      <div className="flex items-center gap-6">

        {/* NOTIFICATIONS */}
        <div className="relative">

          <button
            onClick={() => {
              setShowNotifications(
                !showNotifications
              );

              setShowMenu(false);
            }}
            className="relative rounded-xl p-2 transition hover:bg-gray-100"
          >

            <Bell size={24} />

            {notifications.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white">
                {notifications.length > 9
                  ? "9+"
                  : notifications.length}
              </span>
            )}

          </button>

          {showNotifications && (
            <div className="absolute right-0 top-14 w-96 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

              <div className="flex items-center justify-between border-b bg-gray-50 px-5 py-4">

                <div>
                  <h3 className="font-bold">
                    Notifications
                  </h3>

                  <p className="text-xs text-gray-500">
                    {notifications.length} notification
                    {notifications.length !== 1
                      ? "s"
                      : ""}
                  </p>
                </div>

                <button
                  onClick={() =>
                    setShowNotifications(false)
                  }
                  className="rounded-lg p-1 hover:bg-gray-200"
                >
                  <X size={18} />
                </button>

              </div>

              <div className="max-h-96 overflow-y-auto">

                {notifications.length === 0 ? (
                  <div className="px-5 py-10 text-center">
                    <Bell
                      size={35}
                      className="mx-auto mb-3 text-gray-300"
                    />

                    <p className="font-medium">
                      No notifications
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Everything looks good 🎉
                    </p>
                  </div>
                ) : (
                  notifications.map(
                    (notification) => (
                      <button
                        key={notification.id}
                        onClick={() => {
                          navigate(
                            notification.path
                          );

                          setShowNotifications(false);
                        }}
                        className="flex w-full items-start gap-3 border-b px-5 py-4 text-left hover:bg-gray-50"
                      >

                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            notification.type ===
                            "out"
                              ? "bg-red-100 text-red-600"
                              : notification.type ===
                                "low"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {notification.type ===
                          "sale" ? (
                            <ShoppingCart size={19} />
                          ) : (
                            <AlertTriangle
                              size={19}
                            />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="font-semibold">
                            {notification.title}
                          </p>

                          <p className="mt-1 truncate text-sm text-gray-500">
                            {notification.message}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Click to view
                          </p>
                        </div>

                      </button>
                    )
                  )
                )}

              </div>
            </div>
          )}
        </div>

        {/* PROFILE */}
        <div className="relative">

          <button
            onClick={() => {
              setShowMenu(!showMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-3"
          >

            <img
              src="https://i.pinimg.com/736x/75/91/9a/75919a63d10dd8409036079fd01bae89.jpg"
              alt="Profile"
              className="h-10 w-10 rounded-full object-cover"
            />

            <div className="hidden text-left sm:block">
              <p className="font-medium">
                {profile.name}
              </p>

              <p className="text-xs text-gray-500">
                {profile.email}
              </p>
            </div>

            <ChevronDown
              size={18}
              className={`transition-transform ${
                showMenu
                  ? "rotate-180"
                  : ""
              }`}
            />

          </button>

          {showMenu && (
            <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-2xl border bg-white shadow-xl">

              <div className="border-b bg-gray-50 px-4 py-4">

                <div className="flex items-center gap-3">

                  <img
                    src="https://i.pinimg.com/736x/75/91/9a/75919a63d10dd8409036079fd01bae89.jpg"
                    alt="Profile"
                    className="h-11 w-11 rounded-full object-cover"
                  />

                  <div className="min-w-0">

                    <p className="truncate font-semibold">
                      {profile.name}
                    </p>

                    <p className="truncate text-xs text-gray-500">
                      {profile.email}
                    </p>

                  </div>

                </div>

              </div>

              <button
                onClick={() => {
                  navigate("/profile");
                  setShowMenu(false);
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-gray-100"
              >
                <User size={18} />
                Profile
              </button>

              <button
                onClick={() => {
                  navigate("/settings");
                  setShowMenu(false);
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-gray-100"
              >
                <Settings size={18} />
                Settings
              </button>

              <div className="border-t" />

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>

            </div>
          )}

        </div>

      </div>
    </header>
  );
}

export default Navbar;