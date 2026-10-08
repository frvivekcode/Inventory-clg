import { useEffect, useState } from "react";

function CustomerForm({
  customer,
  onSave,
  onCancel,
}) {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  useEffect(() => {

    if (customer) {

      setFormData({
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
      });

    } else {

      setFormData({
        name: "",
        phone: "",
        email: "",
      });

    }

  }, [customer]);

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone
    ) {
      alert("Please enter customer name and phone.");
      return;
    }

    onSave(formData);
  };

  return (
    <div className="rounded-2xl border bg-white p-6">

      <h2 className="mb-6 text-xl font-bold">
        {customer
          ? "Edit Customer"
          : "Add Customer"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>

          <label className="mb-1 block text-sm font-medium">
            Customer Name
          </label>

          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter customer name"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-300"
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
            className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold hover:bg-yellow-300"
          >
            {customer
              ? "Update Customer"
              : "Add Customer"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default CustomerForm;