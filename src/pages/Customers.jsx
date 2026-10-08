import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";

import customersData from "../data/customers.js";

import CustomerTable from "../components/customers/CustomerTable.jsx";
import CustomerForm from "../components/customers/CustomerForm.jsx";
import CustomerDetails from "../components/customers/CustomerDetails.jsx";

function Customers() {
  const [customers, setCustomers] = useState(() => {
    const savedCustomers = localStorage.getItem("customers");

    return savedCustomers
      ? JSON.parse(savedCustomers)
      : customersData;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Save customers to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "customers",
      JSON.stringify(customers)
    );
  }, [customers]);

  // Search
  const filteredCustomers = customers.filter((customer) => {
    const searchText = search.toLowerCase();

    return (
      customer.name.toLowerCase().includes(searchText) ||
      customer.phone.includes(search) ||
      customer.email.toLowerCase().includes(searchText)
    );
  });

  // Add Customer
  const handleAdd = () => {
    setEditingCustomer(null);
    setShowForm(true);
  };

  // Edit Customer
  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  // Save Customer
  const handleSave = (data) => {
    if (editingCustomer) {
      setCustomers((currentCustomers) =>
        currentCustomers.map((customer) =>
          customer.id === editingCustomer.id
            ? {
                ...customer,
                ...data,
              }
            : customer
        )
      );
    } else {
      const newCustomer = {
        id: Date.now(),
        ...data,
        purchases: 0,
        totalSpent: 0,
        status: "Active",
      };

      setCustomers((currentCustomers) => [
        ...currentCustomers,
        newCustomer,
      ]);
    }

    setShowForm(false);
    setEditingCustomer(null);
  };

  // Delete Customer
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) {
      return;
    }

    setCustomers((currentCustomers) =>
      currentCustomers.filter(
        (customer) => customer.id !== id
      )
    );
  };

  // Statistics
  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const totalPurchases = customers.reduce(
    (total, customer) =>
      total + Number(customer.purchases || 0),
    0
  );

  const totalSpent = customers.reduce(
    (total, customer) =>
      total + Number(customer.totalSpent || 0),
    0
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Customers
          </h1>

          <p className="mt-1 text-gray-500">
            Manage your shop customers.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-semibold hover:bg-yellow-300"
        >
          <Plus size={20} />
          Add Customer
        </button>

      </div>

      {/* Customer Form */}
      {showForm && (
        <CustomerForm
          customer={editingCustomer}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingCustomer(null);
          }}
        />
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl bg-yellow-100 p-5">
          <p className="text-sm text-gray-600">
            Total Customers
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {totalCustomers}
          </h2>
        </div>

        <div className="rounded-2xl bg-green-100 p-5">
          <p className="text-sm text-gray-600">
            Active Customers
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {activeCustomers}
          </h2>
        </div>

        <div className="rounded-2xl bg-blue-100 p-5">
          <p className="text-sm text-gray-600">
            Total Purchases
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {totalPurchases}
          </h2>
        </div>

        <div className="rounded-2xl bg-purple-100 p-5">
          <p className="text-sm text-gray-600">
            Total Spent
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            ₹{totalSpent.toLocaleString("en-IN")}
          </h2>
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
            placeholder="Search customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-yellow-300"
          />

        </div>

      </div>

      {/* Count */}
      <div className="text-sm text-gray-500">
        Showing {filteredCustomers.length} customers
      </div>

      {/* Table */}
      <CustomerTable
        customers={filteredCustomers}
        onView={setSelectedCustomer}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Details */}
      <CustomerDetails
        customer={selectedCustomer}
        isOpen={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
      />

    </div>
  );
}

export default Customers;