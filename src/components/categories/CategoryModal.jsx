function CategoryModal({
  isOpen,
  category,
  onSave,
  onClose,
}) {
  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);

    const name = form.get("name");
    const description = form.get("description");

    if (!name.trim()) {
      alert("Please enter category name");
      return;
    }

    onSave({
      name: name.trim(),
      description: description.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        {/* Header */}

        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            {category ? "Edit Category" : "Add Category"}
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

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="mb-1 block text-sm font-medium">
              Category Name
            </label>

            <input
              name="name"
              defaultValue={category?.name || ""}
              placeholder="Example: Electronics"
              className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-300"
            />

          </div>

          <div>

            <label className="mb-1 block text-sm font-medium">
              Description
            </label>

            <textarea
              name="description"
              defaultValue={category?.description || ""}
              placeholder="Category description..."
              rows="4"
              className="w-full resize-none rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-300"
            />

          </div>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border px-5 py-3"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold hover:bg-yellow-300"
            >
              {category ? "Update Category" : "Add Category"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CategoryModal;