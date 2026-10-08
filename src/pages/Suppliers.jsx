import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";

import suppliersData from "../data/suppliers.js";

import SupplierTable from "../components/suppliers/SupplierTable.jsx";
import SupplierForm from "../components/suppliers/SupplierForm.jsx";
import SupplierDetails from "../components/suppliers/SupplierDetails.jsx";

function Suppliers() {
  const [suppliers, setSuppliers] = useState(() => {
    const savedSuppliers = localStorage.getItem("suppliers");

    return savedSuppliers
      ? JSON.parse(savedSuppliers)
      : suppliersData;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  // Save suppliers to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "suppliers",
      JSON.stringify(suppliers)
    );
  }, [suppliers]);

  // Search
  const filteredSuppliers = suppliers.filter((supplier) => {
    const searchText = search.toLowerCase();

    return (
      supplier.name.toLowerCase().includes(searchText) ||
      supplier.phone.includes(search) ||
      supplier.email.toLowerCase().includes(searchText)
    );
  });

  // Add Supplier
  const handleAdd = () => {
    setEditingSupplier(null);
    setShowForm(true);
  };

  // Edit Supplier
  const handleEdit = (supplier) => {
    setEditingSupplier(supplier);
    setShowForm(true);
  };

  // Save Supplier
  const handleSave = (data) => {
    if (editingSupplier) {
      setSuppliers((currentSuppliers) =>
        currentSuppliers.map((supplier) =>
          supplier.id === editingSupplier.id
            ? {
                ...supplier,
                ...data,
              }
            : supplier
        )
      );
    } else {
      const newSupplier = {
        id: Date.now(),
        ...data,
        products: 0,
        status: "Active",
      };

      setSuppliers((currentSuppliers) => [
        ...currentSuppliers,
        newSupplier,
      ]);
    }

    setShowForm(false);
    setEditingSupplier(null);
  };

  // Delete Supplier
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this supplier?"
    );

    if (!confirmDelete) {
      return;
    }

    setSuppliers((currentSuppliers) =>
      currentSuppliers.filter(
        (supplier) => supplier.id !== id
      )
    );
  };

  // Statistics
  const totalSuppliers = suppliers.length;

  const activeSuppliers = suppliers.filter(
    (supplier) => supplier.status === "Active"
  ).length;

  const totalProducts = suppliers.reduce(
    (total, supplier) =>
      total + Number(supplier.products || 0),
    0
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Suppliers
          </h1>

          <p className="mt-1 text-gray-500">
            Manage your shop suppliers.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-semibold hover:bg-yellow-300"
        >
          <Plus size={20} />
          Add Supplier
        </button>

      </div>

      {/* Supplier Form */}
      {showForm && (
        <SupplierForm
          supplier={editingSupplier}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingSupplier(null);
          }}
        />
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-2xl bg-yellow-100 p-5">
          <p className="text-sm text-gray-600">
            Total Suppliers
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {totalSuppliers}
          </h2>
        </div>

        <div className="rounded-2xl bg-green-100 p-5">
          <p className="text-sm text-gray-600">
            Active Suppliers
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {activeSuppliers}
          </h2>
        </div>

        <div className="rounded-2xl bg-blue-100 p-5">
          <p className="text-sm text-gray-600">
            Total Products
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {totalProducts}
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
            placeholder="Search supplier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-yellow-300"
          />

        </div>

      </div>

      {/* Count */}
      <div className="text-sm text-gray-500">
        Showing {filteredSuppliers.length} suppliers
      </div>

      {/* Table */}
      <SupplierTable
        suppliers={filteredSuppliers}
        onView={setSelectedSupplier}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Details */}
      <SupplierDetails
        supplier={selectedSupplier}
        isOpen={Boolean(selectedSupplier)}
        onClose={() => setSelectedSupplier(null)}
      />

    </div>
  );
}

export default Suppliers;