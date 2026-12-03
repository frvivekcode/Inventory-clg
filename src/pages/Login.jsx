
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import loginCharacter from "./WhatsApp Image 2026-10-08 at 03.51.50.jpeg";

import {
  Lock,
  Mail,
  Eye,
  EyeOff,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Backend Login
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://https://zmart-backend-i711.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success || !data.token) {
        throw new Error(
          data.message || "Invalid email or password"
        );
      }

      // Save authentication token
      localStorage.setItem("token", data.token);

      // Save admin profile
      localStorage.setItem(
        "profile",
        JSON.stringify(data.user)
      );

      // Save login status
      localStorage.setItem("isLoggedIn", "true");

      // Navigate to Dashboard
      navigate("/", { replace: true });

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.message === "Failed to fetch"
          ? "Backend server se connection nahi ho pa raha."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#c8a1f5] px-4 py-6">

      {/* Background Decoration */}

      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#b79bd8] opacity-50 blur-3xl" />

      <div className="absolute -right-20 top-20 h-80 w-80 rounded-full bg-[#eadcf7] opacity-70 blur-3xl" />

      <div className="absolute -bottom-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#b89ad8] opacity-40 blur-3xl" />

      {/* Cloud Decorations */}

      <div className="absolute left-[-5px] top-[25%] hidden sm:block">
        <div className="relative h-8 w-20 rounded-full bg-white/60">
          <div className="absolute -left-2 -top-4 h-9 w-9 rounded-full bg-white/65" />
          <div className="absolute left-6 -top-7 h-14 w-14 rounded-full bg-white/65" />
          <div className="absolute right-0 -top-4 h-9 w-9 rounded-full bg-white/65" />
        </div>
      </div>

      <div className="absolute right-[-8px] bottom-[22%] hidden sm:block">
        <div className="relative h-8 w-20 rounded-full bg-white/60">
          <div className="absolute -left-2 -top-4 h-9 w-9 rounded-full bg-white/65" />
          <div className="absolute left-6 -top-7 h-14 w-14 rounded-full bg-white/65" />
          <div className="absolute right-0 -top-4 h-9 w-9 rounded-full bg-white/65" />
        </div>
      </div>

      {/* Decorative Circles */}

      <div className="absolute left-[12%] top-[42%] h-4 w-4 rounded-full bg-[#ebeaea]" />

      <div className="absolute right-[12%] top-[35%] h-6 w-6 rounded-full bg-white/50" />

      {/* Main Login Card */}

      <div className="relative z-10 w-full max-w-[490px]">

        <div className="overflow-hidden rounded-[38px] border border-white/70 bg-[#f8e9e0] px-6 pb-7 pt-7 shadow-[0_25px_60px_rgba(80,55,105,0.25)] sm:px-8">

          {/* Heart */}

          <div className="mb-2 text-center">
            <span className="text-3xl drop-shadow-sm">
              ❤️
            </span>
          </div>

          {/* Header */}

          <div className="text-center">

            <h1 className="text-[30px] font-bold tracking-tight text-[#70549a]">
              Welcome Back
            </h1>

            <p className="mt-1 text-[13px] font-medium text-[#93849f]">
              Login to continue your journey
            </p>

          </div>

          {/* Character Illustration */}

          <div className="relative mx-auto mt-3 flex h-[160px] w-full items-end justify-center overflow-hidden">

            <img
              src={loginCharacter}
              alt="Login illustration"
              className="h-full w-full object-contain object-center"
            />

          </div>

          {/* Form Card */}

          <div className="relative -mt-1 rounded-[30px] border border-[#eee4ee] bg-[#f8e9e0] px-5 pb-5 pt-5 shadow-[0_8px_25px_rgba(90,65,110,0.10)]">

            {/* Error Message */}

            {error && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-500">
                {error}
              </div>
            )}

            {/* Login Form */}

            <form
              onSubmit={handleLogin}
              className="space-y-4"
            >

              {/* Email */}

              <div className="relative mb-2">

                <div className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#cdb4ed] to-[#a98bd7] text-white shadow-[0_4px_8px_rgba(120,85,160,0.25)]">

                  <Mail size={20} strokeWidth={2} />

                </div>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email or Username"
                  className="h-[52px] w-full rounded-full border border-[#d8cba6] bg-[#f2e8e3] !pl-[62px] pr-4 text-sm font-medium text-[#665574] shadow-[inset_0_2px_5px_rgba(80,50,100,0.04)] outline-none transition placeholder:text-[#aaa0ad] focus:border-[#b69bd7] focus:ring-4 focus:ring-[#e7d9f3]"
                  required
                />

              </div>

              {/* Password */}

              <div className="relative">

                <div className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#cdb4ed] to-[#a98bd7] text-white shadow-[0_4px_8px_rgba(120,85,160,0.25)]">

                  <Lock size={20} strokeWidth={2} />

                </div>

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="h-[52px] w-full rounded-full border border-[#d8cba6] bg-[#f2e8e3] !pl-[62px] pr-[52px] text-sm font-medium text-[#665574] shadow-[inset_0_2px_5px_rgba(80,50,100,0.04)] outline-none transition placeholder:text-[#aaa0ad] focus:border-[#b69bd7] focus:ring-4 focus:ring-[#e7d9f3]"
                  required
                />

                {/* Show / Hide Password */}

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9c8da5] transition hover:text-[#72558f]"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

              {/* Forgot Password */}

              <div className="flex justify-end px-2">

                <button
                  type="button"
                  onClick={() =>
                    alert(
                      "Password reset will be connected later."
                    )
                  }
                  className="text-xs font-medium text-[#9573b8] transition hover:text-[#6d4c91]"
                >
                  Forgot Password?
                </button>

              </div>

              {/* Login Button */}

              <button
                type="submit"
                disabled={loading}
                className="h-[52px] w-full active:scale-95 rounded-full bg-gradient-to-r from-[#b69adb] via-[#aa8bd4] to-[#9c7bc9] text-base font-bold text-white shadow-[0_8px_16px_rgba(137,103,177,0.30)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_22px_rgba(137,103,177,0.35)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
              </button>

            </form>

          </div>

          {/* Brand */}

          <div className="mt-5 text-center">

            <p className="text-xs font-semibold text-[#907da0]">
              Z Mart
            </p>

            <p className="mt-0.5 text-[10px] text-[#b1a5b8]">
              Inventory Management System
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
