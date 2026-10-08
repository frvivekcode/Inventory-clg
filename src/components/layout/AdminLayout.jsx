import { useState } from "react";
import { Menu } from "lucide-react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-950">

      {/* SIDEBAR */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* MAIN AREA */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* MOBILE TOP BAR */}
        <div className="flex h-14 items-center border-b bg-white dark:bg-gray-800 px-4 lg:hidden">

          <button
            onClick={() =>
              setSidebarOpen(true)
            }
            className="rounded-lg p-2 hover:bg-gray-100"
          >
            <Menu size={24} />
          </button>

          <p className="ml-3 font-semibold">
            Inventory Management
          </p>

        </div>

        {/* NAVBAR */}
        <Navbar />

        {/* PAGE CONTENT */}
       <main className="flex-1 overflow-x-hidden bg-gray-100 p-4 md:p-6 dark:bg-gray-950">
          {children}
        </main>

      </div>
    </div>
  );
}

export default AdminLayout;