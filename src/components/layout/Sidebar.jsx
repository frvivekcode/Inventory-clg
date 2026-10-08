import {
  LayoutDashboard,
  Package,
  Tags,
  Warehouse,
  ShoppingCart,
  Truck,
  Users,
  BarChart3,
  Settings,
  Store,
  X,
} from "lucide-react";

import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  const [shopSettings, setShopSettings] = useState(() => {
    const savedSettings = localStorage.getItem("shopSettings");

    return savedSettings
      ? JSON.parse(savedSettings)
      : {
          shopName: "My Shop",
        };
  });

  useEffect(() => {
    const loadSettings = () => {
      const savedSettings =
        localStorage.getItem("shopSettings");

      if (savedSettings) {
        setShopSettings(JSON.parse(savedSettings));
      }
    };

    loadSettings();

    window.addEventListener("focus", loadSettings);

    return () => {
      window.removeEventListener("focus", loadSettings);
    };
  }, []);

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Products",
      path: "/products",
      icon: Package,
    },
    {
      name: "Categories",
      path: "/categories",
      icon: Tags,
    },
    {
      name: "Inventory",
      path: "/inventory",
      icon: Warehouse,
    },
    {
      name: "Sales",
      path: "/sales",
      icon: ShoppingCart,
    },
    {
      name: "Suppliers",
      path: "/suppliers",
      icon: Truck,
    },
    {
      name: "Customers",
      path: "/customers",
      icon: Users,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: BarChart3,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <>
      {/* =================================
          MOBILE OVERLAY
      ================================= */}

      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40  bg-black/40 lg:hidden"
        />
      )}


      {/* =================================
          SIDEBAR
      ================================= */}

      <aside
        className={`
          fixed
          left-5
          top-5
          z-50
          flex
          h-[calc(100vh-40px)]
          w-[200px]
          flex-col
          overflow-hidden
          rounded-[28px]
          border
          border-gray-200
           
          shadow-[0_8px_30px_rgba(0,0,0,0.08)]

          transition-transform
          duration-300

          lg:static
          lg:ml-5
          lg:mt-5
          lg:mb-5
          lg:h-[calc(100vh-40px)]
          lg:translate-x-0

          dark:border-gray-700
          dark:bg-gray-900

          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-[120%]"
          }
        `}
      >

        {/* =================================
            LOGO / SHOP HEADER
        ================================= */}

        <div className="shrink-0 border-b border-gray-200 px-5 py-4 dark:border-gray-700">

          <div className="flex items-center justify-between">

            {/* SHOP INFORMATION */}
            <div className="flex min-w-0 items-center gap-3">

              {/* SHOP ICON */}
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  bg-yellow-400
                  text-gray-900
                  shadow-sm
                "
              >
                <Store
                  size={26}
                  strokeWidth={2.2}
                />
              </div>


              {/* SHOP NAME */}
              <div className="min-w-0">

                <h1
                  className="
                    truncate
                    text-xl
                    font-bold
                    leading-tight
                    text-gray-900
                    dark:text-white
                  "
                >
                  {shopSettings.shopName}
                </h1>

                <p
                  className="
                    mt-1
                    text-xs
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  Inventory Management
                </p>

              </div>

            </div>


            {/* MOBILE CLOSE */}
            <button
              onClick={onClose}
              className="
                rounded-xl
                p-10
                text-gray-600
                transition
                hover:bg-gray-100
                lg:hidden
                dark:text-gray-300
                dark:hover:bg-gray-800
              "
            >
              <X size={22} />
            </button>

          </div>

        </div>


        {/* =================================
            NAVIGATION
        ================================= */}

        <nav
          className="
            flex-1
            overflow-y-auto
            px-4
            py-5
            border-r
            border-black
          "
        >

          {/* MAIN MENU */}
          <p
            className="
              mb-3
              px-3
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-gray-400
            "
          >
            Main Menu
          </p>


          {/* MENU LIST */}
          <div className=" ">

            {menuItems.map((item) => {

              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    px-20
                    py-40
                    text-[15px]
                    font-medium
                    transition-all
                    duration-200

                    ${
                      isActive
                        ? "bg-yellow-400 text-gray-900 shadow-sm"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                    }
                    `
                  }
                >

                  <Icon
                    size={60}
                    strokeWidth={2}
                    className="shrink-0"
                  />

                  <span>
                    {item.name}
                  </span>

                </NavLink>
              );

            })}

          </div>

        </nav>


        {/* =================================
            BOTTOM SHOP INFORMATION
        ================================= */}

        <div
          className="
            shrink-0
            border-t
            border-gray-200
            p-5
            dark:border-gray-700
          "
        >

          <div
            className="
              rounded-2xl
              bg-gray-50
              px-5
              py-4
              dark:bg-gray-800
            "
          >

            <p
              className="
                text-xs
                text-gray-500
                dark:text-gray-400
              "
            >
              Shop Management
            </p>

            <p
              className="
                mt-1
                truncate
                text-sm
                font-semibold
                text-gray-900
                dark:text-white
              "
            >
              {shopSettings.shopName}
            </p>

          </div>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;