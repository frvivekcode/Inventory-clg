import { useEffect, useState } from "react";
import {
  Save,
  Bell,
  Shield,
  Store,
  Mail,
  Phone,
  CircleDollarSign,
} from "lucide-react";

function Settings() {
  // -----------------------------
  // Shop Settings
  // -----------------------------
  const [shopSettings, setShopSettings] = useState(() => {
    const savedSettings =
      localStorage.getItem("shopSettings");

    return savedSettings
      ? JSON.parse(savedSettings)
      : {
          shopName: "My Shop",
          email: "admin@myshop.com",
          phone: "9876543210",
          currency: "INR",
        };
  });

  // -----------------------------
  // Notification Settings
  // -----------------------------
  const [notifications, setNotifications] =
    useState(() => {
      const savedNotifications =
        localStorage.getItem("notifications");

      return savedNotifications
        ? JSON.parse(savedNotifications)
        : {
            lowStock: true,
            newSale: true,
            email: false,
          };
    });

  // -----------------------------
  // Auto Save Shop Settings
  // -----------------------------
  useEffect(() => {
    localStorage.setItem(
      "shopSettings",
      JSON.stringify(shopSettings)
    );
  }, [shopSettings]);

  // -----------------------------
  // Auto Save Notifications
  // -----------------------------
  useEffect(() => {
    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  // -----------------------------
  // Save Settings
  // -----------------------------
  const handleSaveSettings = () => {
    localStorage.setItem(
      "shopSettings",
      JSON.stringify(shopSettings)
    );

    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );

    alert("Settings saved successfully!");
  };

  // -----------------------------
  // Shop Input Change
  // -----------------------------
  const handleShopChange = (e) => {
    const { name, value } = e.target;

    setShopSettings((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // -----------------------------
  // Notification Toggle
  // -----------------------------
  const toggleNotification = (name) => {
    setNotifications((current) => ({
      ...current,
      [name]: !current[name],
    }));
  };

  return (
    <div className="space-y-6">
      {/* =========================
          PAGE HEADER
      ========================== */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Settings
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your shop preferences and application settings.
          </p>
        </div>

        <button
          onClick={handleSaveSettings}
          className="flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-gray-900 transition hover:bg-yellow-500"
        >
          <Save size={18} />
          Save Settings
        </button>
      </div>

      {/* =========================
          SHOP SETTINGS
      ========================== */}
      <div className="rounded-2xl border bg-white p-5 md:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
            <Store size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Shop Settings
            </h2>

            <p className="text-sm text-gray-500">
              Update your shop information.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Shop Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Shop Name
            </label>

            <div className="relative">
              <Store
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                name="shopName"
                value={shopSettings.shopName}
                onChange={handleShopChange}
                placeholder="Enter shop name"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-gray-900 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                name="email"
                value={shopSettings.email}
                onChange={handleShopChange}
                placeholder="Enter email"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-gray-900 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Phone
            </label>

            <div className="relative">
              <Phone
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                name="phone"
                value={shopSettings.phone}
                onChange={handleShopChange}
                placeholder="Enter phone number"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-gray-900 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
              />
            </div>
          </div>

          {/* Currency */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Currency
            </label>

            <div className="relative">
              <CircleDollarSign
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                name="currency"
                value={shopSettings.currency}
                onChange={handleShopChange}
                className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-gray-900 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
              >
                <option value="INR">
                  INR (₹)
                </option>

                <option value="USD">
                  USD ($)
                </option>

                <option value="EUR">
                  EUR (€)
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          NOTIFICATIONS
      ========================== */}
      <div className="rounded-2xl border bg-white p-5 md:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <Bell size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Notifications
            </h2>

            <p className="text-sm text-gray-500">
              Manage your notification preferences.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Low Stock */}
          <div className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
            <div>
              <p className="font-medium text-gray-900">
                Low Stock Alerts
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Get notified when products have low stock.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                toggleNotification("lowStock")
              }
              className={`relative h-6 w-12 shrink-0 rounded-full transition ${
                notifications.lowStock
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
                  notifications.lowStock
                    ? "left-7"
                    : "left-1"
                }`}
              />
            </button>
          </div>

          {/* New Sale */}
          <div className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
            <div>
              <p className="font-medium text-gray-900">
                New Sale Alerts
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Get notified when a new sale is created.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                toggleNotification("newSale")
              }
              className={`relative h-6 w-12 shrink-0 rounded-full transition ${
                notifications.newSale
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
                  notifications.newSale
                    ? "left-7"
                    : "left-1"
                }`}
              />
            </button>
          </div>

          {/* Email */}
          <div className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
            <div>
              <p className="font-medium text-gray-900">
                Email Notifications
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Receive important notifications by email.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                toggleNotification("email")
              }
              className={`relative h-6 w-12 shrink-0 rounded-full transition ${
                notifications.email
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
                  notifications.email
                    ? "left-7"
                    : "left-1"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* =========================
          SECURITY INFO
      ========================== */}
      <div className="rounded-2xl border bg-white p-5 md:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
            <Shield size={22} />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">
              Security
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your settings are currently stored locally
              in your browser.
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Backend authentication and database security
              will be added later.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;