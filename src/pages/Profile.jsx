import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Shield,
  Save,
  Lock,
} from "lucide-react";

function Profile() {
  // -----------------------------
  // Profile State
  // -----------------------------
  const [profile, setProfile] = useState(() => {
    const savedProfile =
      localStorage.getItem("profile");

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: "Admin",
          email: "admin@myshop.com",
          phone: "9876543210",
          role: "Shop Administrator",
        };
  });

  const [saved, setSaved] = useState(false);

  // -----------------------------
  // Auto Save Profile
  // -----------------------------
  useEffect(() => {
    localStorage.setItem(
      "profile",
      JSON.stringify(profile)
    );
  }, [profile]);

  // -----------------------------
  // Input Change
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((current) => ({
      ...current,
      [name]: value,
    }));

    setSaved(false);
  };

  // -----------------------------
  // Save Profile
  // -----------------------------
  const handleSave = () => {
    localStorage.setItem(
      "profile",
      JSON.stringify(profile)
    );

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* =========================
          PAGE HEADER
      ========================== */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Profile
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your account information.
        </p>
      </div>

      {/* =========================
          PROFILE CARD
      ========================== */}
      <div className="rounded-2xl border bg-white p-5 md:p-6">
        {/* Profile Header */}
        <div className="flex flex-col items-center gap-4 border-b pb-6 sm:flex-row">
          {/* Avatar */}
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-yellow-100 text-yellow-700">
            <User size={42} />
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-gray-900">
              {profile.name || "Admin"}
            </h2>

            <p className="mt-1 text-gray-500">
              {profile.role}
            </p>

            <p className="mt-1 text-sm text-gray-400">
              {profile.email}
            </p>
          </div>
        </div>

        {/* Personal Information */}
        <div className="mt-6">
          <h2 className="text-xl font-bold text-gray-900">
            Personal Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Update your personal account details.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone
              </label>

              <div className="relative">
                <Phone
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                />
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Role
              </label>

              <input
                type="text"
                value={profile.role}
                disabled
                className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
              />

              <p className="mt-1 text-xs text-gray-400">
                Role can only be changed by an administrator.
              </p>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-6 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-end">
          {saved && (
            <span className="text-sm font-medium text-green-600">
              ✓ Profile saved successfully
            </span>
          )}

          <button
            onClick={handleSave}
            className="flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-3 font-semibold text-gray-900 transition hover:bg-yellow-500"
          >
            <Save size={19} />
            Save Profile
          </button>
        </div>
      </div>

      {/* =========================
          ACCOUNT SECURITY
      ========================== */}
      <div className="rounded-2xl border bg-white p-5 md:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
            <Shield size={22} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Account Security
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage your account security settings.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Change Password */}
          <button
            onClick={() =>
              alert(
                "Password change will be connected to backend authentication later."
              )
            }
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <Lock size={18} />
            Change Password
          </button>

          {/* Two Factor */}
          <button
            onClick={() =>
              alert(
                "Two-factor authentication will be added with backend authentication."
              )
            }
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <Shield size={18} />
            Two-Factor Authentication
          </button>
        </div>
      </div>

      {/* =========================
          ACCOUNT STATUS
      ========================== */}
      <div className="rounded-2xl border bg-green-50 p-5">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 h-3 w-3 rounded-full bg-green-500" />

          <div>
            <p className="font-semibold text-green-800">
              Account Active
            </p>

            <p className="mt-1 text-sm text-green-700">
              Your shop administrator account is currently active.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;