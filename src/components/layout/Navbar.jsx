import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiLogOut,
  FiChevronDown,
  FiMenu,
  FiX,
} from "react-icons/fi";
import {
  logout,
  selectIsAuthenticated,
  selectUser,
} from "../../Redux/slices/authSlice";
import Button from "../common/Button";

const baseLinks = [
  { label: "Home", to: "/", end: true },
  { label: "Products", to: "/products" },
  { label: "Categories", to: "/categories" },
  { label: "About", to: "/about" },
];

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const isAdmin = isAuthenticated && user?.role === "admin";
  const links = isAdmin
    ? [...baseLinks, { label: "Dashboard", to: "/admin/dashboard" }]
    : baseLinks;
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  function handleLogout() {
    setMenuOpen(false);
    dispatch(logout());
    navigate("/");
  }

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-gutter py-sm">
        <div className="flex items-center gap-lg">
          <span className="text-headline-md font-bold text-primary">
            ShopEase
          </span>
          <div className="hidden md:flex gap-md">
            {links.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `text-body-md transition-colors hover:text-primary ${
                    isActive
                      ? "font-bold text-primary"
                      : "text-on-surface-variant"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-md">
          <div className="relative hidden sm:block">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-64 rounded-full border-none bg-surface-container-low py-2 pl-10 pr-4 text-body-md outline-none focus:ring-2 focus:ring-primary-container"
            />
          </div>
          <NavLink
            to="/cart"
            aria-label="Cart"
            className={({ isActive }) =>
              `rounded-full p-2 transition-colors hover:bg-surface-container ${
                isActive ? "bg-surface-container" : ""
              }`
            }
          >
            <FiShoppingCart className="text-primary" />
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileNavOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={mobileNavOpen}
            className="rounded-full p-2 transition-colors hover:bg-surface-container md:hidden"
          >
            {mobileNavOpen ? (
              <FiX className="text-primary" />
            ) : (
              <FiMenu className="text-primary" />
            )}
          </button>

          {isAuthenticated ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                aria-label="Account menu"
                aria-expanded={menuOpen}
                className="flex items-center gap-1 rounded-full p-2 transition-colors hover:bg-surface-container"
              >
                <FiUser className="text-primary" />
                <FiChevronDown
                  className={`text-on-surface-variant transition-transform ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-44 overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest shadow-level2">
                  <Link
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-sm px-md py-sm text-body-md text-on-surface hover:bg-surface-container-low"
                  >
                    <FiUser /> Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-sm px-md py-sm text-left text-body-md text-error hover:bg-surface-container-low"
                  >
                    <FiLogOut /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login">
              <Button variant="primary">Login</Button>
            </Link>
          )}
        </div>
      </div>

      {mobileNavOpen && (
        <div className="border-t border-outline-variant bg-surface-container-lowest px-gutter py-sm md:hidden">
          <div className="flex flex-col gap-sm">
            <div className="relative sm:hidden">
              <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full rounded-full border-none bg-surface-container-low py-2 pl-10 pr-4 text-body-md outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>
            {links.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.end}
                onClick={() => setMobileNavOpen(false)}
                className={({ isActive }) =>
                  `text-body-md transition-colors hover:text-primary ${
                    isActive
                      ? "font-bold text-primary"
                      : "text-on-surface-variant"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
