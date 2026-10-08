import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import productsData from "../data/products.js";

import ProductTable from "../components/products/ProductTable.jsx";
import ProductFilters from "../components/products/ProductFilters.jsx";
import ProductModal from "../components/products/ProductModal.jsx";

function Products() {
  // -----------------------------
  // Load Products
  // -----------------------------
  const [products, setProducts] = useState(() => {
    const savedProducts =
      localStorage.getItem("products");

    return savedProducts
      ? JSON.parse(savedProducts)
      : productsData;
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingProduct, setEditingProduct] =
    useState(null);

  // -----------------------------
  // Save Products
  // -----------------------------
  useEffect(() => {
    localStorage.setItem(
      "products",
      JSON.stringify(products)
    );
  }, [products]);

  // -----------------------------
  // Search + Category Filter
  // -----------------------------
  const filteredProducts = products.filter(
    (product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return (
        matchesSearch && matchesCategory
      );
    }
  );

  // -----------------------------
  // Add Product
  // -----------------------------
  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  // -----------------------------
  // Edit Product
  // -----------------------------
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  // -----------------------------
  // Delete Product
  // -----------------------------
  const handleDeleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.filter(
        (product) => product.id !== id
      )
    );
  };

  // -----------------------------
  // Save Product
  // -----------------------------
  const handleSaveProduct = (productData) => {
    const stock = Number(
      productData.stock || 0
    );

    const status =
      stock === 0
        ? "Out of Stock"
        : stock <= 10
        ? "Low Stock"
        : "In Stock";

    if (editingProduct) {
      // Update existing product
      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === editingProduct.id
            ? {
                ...product,
                ...productData,
                stock,
                status,
              }
            : product
        )
      );
    } else {
      // Add new product
      const newProduct = {
        ...productData,
        id: Date.now(),
        stock,
        status,
      };

      setProducts((currentProducts) => [
        ...currentProducts,
        newProduct,
      ]);
    }

    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">

      {/* =========================
          HEADER
      ========================== */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Products
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage all products in your shop.
          </p>
        </div>

        <button
          onClick={handleAddProduct}
          className="flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-gray-900 transition hover:bg-yellow-500"
        >
          <Plus size={20} />
          Add Product
        </button>

      </div>

      {/* =========================
          FILTERS
      ========================== */}
      <ProductFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      {/* =========================
          PRODUCT COUNT
      ========================== */}
      <div className="text-sm text-gray-500 dark:text-gray-400">
        Showing{" "}
        <span className="font-semibold text-gray-900 dark:text-white">
          {filteredProducts.length}
        </span>{" "}
        products
      </div>

      {/* =========================
          PRODUCT TABLE
      ========================== */}
      <ProductTable
        products={filteredProducts}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />

      {/* =========================
          PRODUCT MODAL
      ========================== */}
      <ProductModal
        isOpen={isModalOpen}
        product={editingProduct}
        onSave={handleSaveProduct}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
      />

    </div>
  );
}

export default Products;