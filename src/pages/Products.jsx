
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import ProductTable from "../components/products/ProductTable.jsx";
import ProductFilters from "../components/products/ProductFilters.jsx";
import ProductModal from "../components/products/ProductModal.jsx";

const API_URL = "http://https://zmart-backend-i711.onrender.com/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products, categories and suppliers
  const fetchData = async () => {
    try {
      setError("");

      const [productsRes, categoriesRes, suppliersRes] =
        await Promise.all([
          fetch(`${API_URL}/products`),
          fetch(`${API_URL}/categories`),
          fetch(`${API_URL}/suppliers`),
        ]);

      const productsData = await productsRes.json();
      const categoriesData = await categoriesRes.json();
      const suppliersData = await suppliersRes.json();

      if (
        !productsRes.ok ||
        !categoriesRes.ok ||
        !suppliersRes.ok
      ) {
        throw new Error("Failed to fetch data from server");
      }

      setProducts(
        (productsData.products || []).map((item) => ({
          ...item,
          id: item.product_id,
          name: item.product_name,
          category: item.category_name,
          stock: item.quantity,
          price: item.selling_price,
        }))
      );

      setCategories(categoriesData.categories || []);
      setSuppliers(suppliersData.suppliers || []);
    } catch (err) {
      console.error("Fetch data error:", err);
      setError("Unable to load products. Please check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Add or update product
  const handleSaveProduct = async (formData) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      const isEditing = Boolean(editingProduct);

      const url = isEditing
        ? `${API_URL}/products/${editingProduct.id}`
        : `${API_URL}/products`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save product");
      }

      setIsModalOpen(false);
      setEditingProduct(null);

      await fetchData();

      alert(
        isEditing
          ? "Product updated successfully!"
          : "Product added successfully!"
      );
    } catch (err) {
      console.error("Save product error:", err);
      alert(err.message);
    }
  };

  // Delete product
  const handleDeleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete product");
      }

      await fetchData();
      alert("Product deleted successfully!");
    } catch (err) {
      console.error("Delete product error:", err);
      alert(err.message);
    }
  };

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name?.toLowerCase().includes(search.toLowerCase()) ||
      product.sku?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Products
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your shop products and stock.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-gray-900 transition hover:bg-yellow-500"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <ProductFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button
            onClick={fetchData}
            className="ml-2 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Products Table */}
      {loading ? (
        <div className="rounded-2xl border bg-white py-12 text-center text-gray-500">
          Loading products...
        </div>
      ) : (
        <ProductTable
          products={filteredProducts}
          onEdit={handleEdit}
          onDelete={handleDeleteProduct}
        />
      )}

      {/* Product Modal */}
      <ProductModal
        isOpen={isModalOpen}
        product={editingProduct}
        categories={categories}
        suppliers={suppliers}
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
