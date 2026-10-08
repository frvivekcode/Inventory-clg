import { useEffect, useState } from "react";

function SupplierForm({
  supplier,
  onSave,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    if (supplier) {
      setFormData({
        name: supplier.name,
        phone: supplier.phone,
        email: supplier.email,
      });
    } else {
      setFormData({
        name: "",
        phone: "",
        email: "",
      });
    }
  }, [supplier]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert("Please enter supplier name and phone.");
      return;
    }

    onSave(formData);
  };

  return (
    <div className="rounded-2xl border bg-white p-6">

      <h2 className="mb-6 text-xl font-bold">
        {supplier ? "Edit Supplier" : "Add Supplier"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>
          <label className="mb-1 block text-sm font-medium">
            Supplier Name
          </label>

          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter supplier name"
            className="w-full rounded-xl border px-4 py-3 outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Phone Number
          </label>

          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            className="w-full rounded-xl border px-4 py-3 outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            className="w-full rounded-xl border px-4 py-3 outline-none"
          />
        </div>

        <div className="flex justify-end gap-3">

          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border px-5 py-3"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold"
          >
            {supplier ? "Update Supplier" : "Add Supplier"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default SupplierForm;