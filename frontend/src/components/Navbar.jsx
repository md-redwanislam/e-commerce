import { useLayoutEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { clearTokens, getAccessToken } from "../utils/auth.js";

function Navbar() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light",
  );
  const { cartItems } = useCart();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isLoggedIn = !!getAccessToken();

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const handleLogout = () => {
    clearTokens();
    navigate("/login");
  };
  return (
    <>
      <nav className="sticky top-0 z-50 flex w-full items-center justify-between bg-white px-4 py-3 shadow-md sm:fixed sm:px-6 sm:py-6">
        <Link
          to="/"
          className="whitespace-nowrap text-lg font-bold text-gray-800 sm:text-2xl"
        >
          🛍️ DjangoE-Com
        </Link>

        <div className="hidden items-center gap-6 sm:flex">
          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="font-medium text-gray-800 hover:text-gray-600"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="font-medium text-gray-800 hover:text-gray-600"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="font-medium text-gray-800 hover:text-gray-600"
            >
              Logout
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            className="whitespace-nowrap text-sm font-medium text-gray-800 hover:text-gray-600 sm:text-base"
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
          <Link
            to="/cart"
            className="relative hidden font-medium text-gray-800 hover:text-gray-600 sm:inline"
          >
            🛒 Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 rounded-full bg-red-500 px-2 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      <nav
        aria-label="Mobile navigation"
        className="mobile-tab-bar fixed inset-x-0 bottom-0 z-50 flex items-stretch border-t bg-white shadow-lg sm:hidden"
      >
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium ${
              isActive ? "text-blue-600" : "text-gray-600"
            }`
          }
        >
          <span aria-hidden="true">🏠</span>
          <span>Home</span>
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium ${
              isActive ? "text-blue-600" : "text-gray-600"
            }`
          }
        >
          <span aria-hidden="true">🛒</span>
          <span>Cart</span>
        </NavLink>
        {!isLoggedIn ? (
          <>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium ${
                  isActive ? "text-blue-600" : "text-gray-600"
                }`
              }
            >
              <span aria-hidden="true">👤</span>
              <span>Login</span>
            </NavLink>
            <NavLink
              to="/signup"
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium ${
                  isActive ? "text-blue-600" : "text-gray-600"
                }`
              }
            >
              <span aria-hidden="true">✚</span>
              <span>Sign Up</span>
            </NavLink>
          </>
        ) : (
          <button
            type="button"
            onClick={handleLogout}
            className="flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium text-gray-600"
          >
            <span aria-hidden="true">↪</span>
            <span>Logout</span>
          </button>
        )}
      </nav>
    </>
  );
}

export default Navbar;
