import ProductForm from "./ProductForm.jsx";

function ProductModal({
  isOpen,
  product,
  onSave,
  onClose,
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            {product ? "Edit Product" : "Add Product"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-black"
          >
            ×
          </button>

        </div>

        {/* Form */}
        <ProductForm
          product={product}
          onSave={onSave}
          onCancel={onClose}
        />

      </div>

    </div>
  );
}

export default ProductModal;