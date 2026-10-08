import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import CategoryTable from "../components/categories/CategoryTable.jsx";
import CategoryModal from "../components/categories/CategoryModal.jsx";

const defaultCategories = [
  {
    id: 1,
    name: "Grocery",
    description: "Daily grocery items",
    products: 15,
  },
  {
    id: 2,
    name: "Beverages",
    description: "Cold drinks and beverages",
    products: 10,
  },
  {
    id: 3,
    name: "Personal Care",
    description: "Personal care products",
    products: 8,
  },
  {
    id: 4,
    name: "Household",
    description: "Household cleaning products",
    products: 12,
  },
];
function Categories() {
  const [categories, setCategories] = useState(() => {
    const savedCategories = localStorage.getItem("categories");

    return savedCategories
      ? JSON.parse(savedCategories)
      : defaultCategories;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // Save categories to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "categories",
      JSON.stringify(categories)
    );
  }, [categories]);

  // Add Category
  const handleAdd = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  // Edit Category
  const handleEdit = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  // Delete Category
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) {
      return;
    }

    setCategories((currentCategories) =>
      currentCategories.filter(
        (category) => category.id !== id
      )
    );
  };

  // Save Category
  const handleSave = (categoryData) => {
    if (editingCategory) {
      // Update
      setCategories((currentCategories) =>
        currentCategories.map((category) =>
          category.id === editingCategory.id
            ? {
                ...category,
                ...categoryData,
              }
            : category
        )
      );
    } else {
      // Add
      const newCategory = {
        id: Date.now(),
        ...categoryData,
        products: 0,
      };

      setCategories((currentCategories) => [
        ...currentCategories,
        newCategory,
      ]);
    }

    setIsModalOpen(false);
    setEditingCategory(null);
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Categories
          </h1>

          <p className="mt-1 text-gray-500">
            Manage product categories.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-semibold hover:bg-yellow-300"
        >
          <Plus size={20} />
          Add Category
        </button>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        <div className="rounded-2xl bg-yellow-100 p-5">
          <p className="text-sm text-gray-600">
            Total Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {categories.length}
          </h2>
        </div>

        <div className="rounded-2xl bg-blue-100 p-5">
          <p className="text-sm text-gray-600">
            Total Products
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {categories.reduce(
              (total, category) =>
                total + Number(category.products || 0),
              0
            )}
          </h2>
        </div>

      </div>

      {/* Category Table */}
      <CategoryTable
        categories={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Category Modal */}
      <CategoryModal
        isOpen={isModalOpen}
        category={editingCategory}
        onSave={handleSave}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCategory(null);
        }}
      />

    </div>
  );
}

export default Categories;