import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useNavigate, useLocation } from "react-router";

import Button from "../components/Button";
import Toast from "../components/Toast";
import Auth from "../context/Authcontext";
import officewear from "../assets/officewear.jpg";

const URL = "https://lunavest-ecormerce.onrender.com";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  // If Auth is a hook returning { login }, change this to: const { login } = Auth();
  const {login} = Auth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Toast shape: { id, type: "success" | "error", message } or null.
  // Starts with the message sent from the Register page (if any).
  const [toast, setToast] = useState(() =>
    location.state?.message
      ? { id: Date.now(), type: "success", message: location.state.message }
      : null
  );

  const redirectTimer = useRef(null);

  const showToast = (type, message) =>
    setToast({ id: Date.now(), type, message });

  const closeToast = useCallback(() => setToast(null), []);

  // Remove the message from history so it doesn't reappear on refresh
  useEffect(() => {
    if (location.state?.message) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, );

  useEffect(() => {
    const timer = redirectTimer.current;
    return () => clearTimeout(timer);
  }, );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setToast(null);

    try {
      const response = await fetch(`${URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to login");
      }

      login(data.user, data.token);
      navigate("/", {
      state: { message: `Welcome back${data.user?.name ? `, ${data.user.name}` : ""}!` },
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
        <div className="relative min-h-70 md:min-h-170 overflow-hidden">
          <img
            src={officewear}
            alt="Fashion handbag collection"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12 text-white">
            <Link to="/" className="text-2xl font-semibold tracking-tight">
              thetotebagshop<sup className="text-xs">®</sup>
            </Link>

            <div className="max-w-sm">
              <span className="text-xs tracking-[4px] uppercase">
                Carry your style
              </span>

              <h2 className="text-4xl md:text-5xl font-medium mt-5 leading-tight">
                Your style.
                <br />
                Your everyday
                <br />
                essential.
              </h2>

              <p className="text-white/80 text-sm mt-5 leading-7">
                Discover timeless pieces designed to make every day a little
                more stylish.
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
                Welcome back.
              </h1>

              <p className="text-gray-500 text-sm mt-3">
                Sign in to continue shopping with us.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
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
                  autoComplete="email"
                  className="w-full h-13 px-4 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#001d1b] transition"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-[#071d1b]"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs text-[#001d1b] hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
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

              {/* REMEMBER ME */}
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" className="accent-[#001d1b] w-4 h-4" />
                Remember me
              </label>

              {/* LOGIN BUTTON */}
              <Button
                btnname={loading ? "SIGNING IN..." : "SIGN IN"}
                type="submit"
                className={`w-full py-4 bg-[#001d1b] text-white rounded-lg text-sm tracking-[2px] transition ${
                  loading
                    ? "opacity-60 cursor-not-allowed"
                    : "hover:bg-[#173b37]"
                }`}
              />
            </form>

            <div className="mt-8 text-center text-sm text-gray-500">
              Don't have an account?
              <Link
                to="/register"
                className="ml-2 text-[#001d1b] font-semibold hover:underline"
              >
                Create account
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