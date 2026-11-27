import { useState, useCallback } from "react";
import { Link, useNavigate } from "react-router";

import Button from "../components/Button";
import Toast from "../components/Toast";
import officewear from "../assets/officewear.jpg";

const URL = "https://lunavest-ecormerce.onrender.com";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) =>
    setToast({ id: Date.now(), type, message });

  const closeToast = useCallback(() => setToast(null), []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (form.password.length < 6) {
      showToast("error", "Password must be at least 6 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      showToast("error", "Passwords do not match");
      return;
    }

    setLoading(true);
    setToast(null);

    try {
      const response = await fetch(`${URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to register");
      }

      navigate("/login", {
        state: { message: "User registered successfully. Please sign in." },
      });
    } catch (err) {
      showToast("error", err.message || "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8 md:px-8">
      {toast && (
        <Toast
          key={toast.id}
          type={toast.type}
          message={toast.message}
          onClose={closeToast}
          duration={5000}
        />
      )}

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
        {/* LEFT IMAGE */}
        <div className="relative min-h-[280px] md:min-h-[760px] overflow-hidden">
          <img
            src={officewear}
            alt="Fashion handbag collection"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12 text-white">
            <Link to="/" className="text-2xl font-semibold tracking-tight">
              thetotebagshop <span></span>
            </Link>

            <div className="max-w-sm">
              <span className="text-xs tracking-[4px] uppercase">
                Join us
              </span>

              <h2 className="text-4xl md:text-5xl font-medium mt-5 leading-tight">
                Start your
                <br />
                style story.
              </h2>

              <p className="text-white/80 text-sm mt-5 leading-7">
                Create an account to save your favorites, track orders and
                check out faster.
              </p>
            </div>

            <p className="text-xs tracking-widest text-white/70">
              THE TOTEBAGSHOP · CARRY YOUR STYLE
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="flex items-center justify-center px-6 py-12 md:px-12 lg:px-16">
          <div className="w-full max-w-md">
            <div className="mb-10">
              <p className="text-xs tracking-[3px] text-gray-400 mb-4">
                THE TOTEBAGSHOP
              </p>

              <h1 className="text-3xl md:text-4xl font-semibold text-[#071d1b]">
                Create your account.
              </h1>

              <p className="text-gray-500 text-sm mt-3">
                It only takes a minute to get started.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2 text-[#071d1b]"
                >
                  Full name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  // autoComplete="name"
                  className="w-full h-13 px-4 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#001d1b] transition"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2 text-[#071d1b]"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  // autoComplete="email"
                  className="w-full h-13 px-4 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#001d1b] transition"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium mb-2 text-[#071d1b]"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                    required
                    // autoComplete="new-password"
                    className="w-full h-13 px-4 pr-16 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#001d1b] transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-500"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium mb-2 text-[#071d1b]"
                >
                  Confirm password
                </label>

                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  required
                  autoComplete="new-password"
                  className="w-full h-13 px-4 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#001d1b] transition"
                />
              </div>

              {/* REGISTER BUTTON */}
              <Button
                btnname={loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
                type="submit"
                className={`w-full py-4 bg-[#001d1b] text-white rounded-lg text-sm tracking-[2px] transition ${
                  loading
                    ? "opacity-60 cursor-not-allowed"
                    : "hover:bg-[#173b37]"
                }`}
              />
            </form>

            <div className="mt-8 text-center text-sm text-gray-500">
              Already have an account?
              <Link
                to="/login"
                className="ml-2 text-[#001d1b] font-semibold hover:underline"
              >
                Sign in
              </Link>
            </div>

            <div className="mt-14 pt-6 border-t border-gray-100 text-center">
              <p className="text-[10px] tracking-[3px] text-gray-400">
                CARRY YOUR STYLE.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}