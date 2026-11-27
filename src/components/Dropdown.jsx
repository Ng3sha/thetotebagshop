
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router";

import { RiUserLine, RiUser3Line, RiShoppingBag3Line, RiLogoutBoxRLine, RiLoginBoxLine, } from "react-icons/ri";
import Button from "./Button";
import Auth  from "../context/Authcontext";

export default function AccountDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const { user, logout, authLoading } = Auth();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logout();
      setIsOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="relative" ref={dropdownRef}>

      {/* ACCOUNT ICON */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label="Open account menu"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
        className="cursor-pointer"
      >
        <Button
          type="button"
          className="rounded-md p-2.5 text-stone-700 transition-colors duration-200 hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 cursor-pointer"
          icon={<RiUserLine className="w-9 h-9" />}
        />
      </div>

      {/* DROPDOWN CONTENT */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-3 w-72 bg-white border border-stone-200 rounded-xl shadow-xl z-50 overflow-hidden">

          {authLoading ? (
            <div className="px-5 py-6 text-center text-sm text-stone-500">
              Loading account...
            </div>
          ) : !user ? (

            /* LOGGED OUT */
            <>
              <div className="px-5 py-4 border-b border-stone-100">
                <h3 className="text-sm font-semibold text-stone-900">
                  Welcome to TheToteBagShop
                </h3>

                <p className="text-xs text-stone-500 mt-1">
                  Sign in or create an account to continue.
                </p>
              </div>

              <div className="p-3 space-y-2">

                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[#001d1b] text-[#001d1b] hover:text-white rounded-lg border-stone-200 border transition"
                >
                  <RiLoginBoxLine className="text-xl" />
                  <span className="text-sm font-medium">
                    Login
                  </span>
                </Link>

                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 border border-stone-200 text-stone-800 rounded-lg hover:bg-[#001d1b] hover:text-white transition"
                >
                  <RiUser3Line className="text-xl" />
                  <span className="text-sm font-medium">
                    Create Account
                  </span>
                </Link>

              </div>
            </>

          ) : (

            /* LOGGED IN */
            <>
              <div className="px-5 py-5 border-b border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-[#001d1b] text-white flex items-center justify-center text-lg font-semibold">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-stone-900 truncate">
                      {user.name}
                    </h3>
                    <p className="text-xs text-stone-500 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-xs text-stone-500">
                  <div className="flex justify-between gap-2">
                    <span>Account role</span>
                    <span className="font-medium text-stone-800 capitalize">
                      {user.role}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Member since</span>
                    <span className="font-medium text-stone-800">
                      {formatDate(user.createdAt)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Customer ID</span>
                    <span className="font-medium text-stone-800 truncate max-w-28">
                      {user.id}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-2">
                <Link
                  to="/account"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-stone-700 hover:bg-stone-100 rounded-lg transition"
                >
                  <RiUser3Line className="text-xl" />
                  <span className="text-sm">
                    My Account
                  </span>
                </Link>

                <Link
                  to="/orders"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-stone-700 hover:bg-stone-100 rounded-lg transition"
                >
                  <RiShoppingBag3Line className="text-xl" />
                  <span className="text-sm">
                    My Orders
                  </span>
                </Link>

                <div className="border-t border-stone-100 my-2" />

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50"
                >
                  <RiLogoutBoxRLine className="text-xl" />

                  <span className="text-sm">
                    {loggingOut ? "Logging out..." : "Logout"}
                  </span>
                </button>

              </div>
            </>
          )}

        </div>
      )}

    </div>
  );
}
