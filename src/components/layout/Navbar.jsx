import { useEffect, useMemo, useRef, useState } from "react";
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
import { fetchProducts } from "../../Redux/slices/ProductsSlice";
import { fetchCart, selectTotalItems } from "../../Redux/slices/cartSlice";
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
  const { data } = useSelector((state) => state.productsR);
  const totalItems = useSelector(selectTotalItems);
  const isAdmin = isAuthenticated && user?.role === "admin";
  const links = isAdmin
    ? [...baseLinks, { label: "Dashboard", to: "/admin/dashboard" }]
    : baseLinks;
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const menuRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    if (!data.length) {
      dispatch(fetchProducts());
    }
  }, [data.length, dispatch]);

  useEffect(() => {
    // Guests have no cart to load; logging out clears whatever was there.
    if (isAuthenticated) {
      dispatch(fetchCart());
    }
  }, [dispatch, isAuthenticated]);

  const matchedProducts = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();

    if (!normalizedTerm) {
      return [];
    }

    return data
      .filter((product) => {
        const searchableText = [
          product.title,
          product.category,
          product.description,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(normalizedTerm);
      })
      .slice(0, 6);
  }, [data, searchTerm]);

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

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleLogout() {
    setMenuOpen(false);
    dispatch(logout());
    navigate("/");
  }

  function handleSearchSelect(productId) {
    setSearchOpen(false);
    setSearchTerm("");
    navigate(`/products/${productId}`);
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
          <div className="relative hidden sm:block" ref={searchRef}>
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              placeholder="Search products..."
              className="w-72 rounded-full border-none bg-surface-container-low py-2 pl-10 pr-4 text-body-md outline-none focus:ring-2 focus:ring-primary-container"
            />

            {searchOpen && matchedProducts.length > 0 ? (
              <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-level3">
                <div className="border-b border-outline-variant px-md py-2 text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Matched Products
                </div>
                <div className="max-h-96 overflow-auto py-2">
                  {matchedProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => handleSearchSelect(product.id)}
                      className="flex w-full items-center gap-3 px-md py-sm text-left transition-colors hover:bg-surface-container-low"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-12 w-12 rounded-lg object-contain bg-surface-container-low"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-body-md font-semibold text-on-surface">
                          {product.title}
                        </p>
                        <p className="truncate text-label-sm uppercase tracking-wider text-on-surface-variant">
                          {product.category}
                        </p>
                      </div>
                      <span className="text-body-md font-semibold text-primary">
                        ${Number(product.price || 0).toFixed(2)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : searchOpen && searchTerm.trim() ? (
              <div className="absolute left-0 top-full z-50 mt-2 w-full rounded-2xl border border-outline-variant bg-surface-container-lowest p-md shadow-level3">
                <p className="text-body-md text-on-surface-variant">
                  No matching products found.
                </p>
              </div>
            ) : null}
          </div>
          <NavLink
            to="/cart"
            aria-label="Cart"
            className={({ isActive }) =>
              `relative rounded-full p-2 transition-colors hover:bg-surface-container ${
                isActive ? "bg-surface-container" : ""
              }`
            }
          >
            <FiShoppingCart className="text-primary" />
            {totalItems > 0 && (
              <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-error text-[10px] font-bold text-on-primary">
                {totalItems}
              </span>
            )}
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
            <div className="relative sm:hidden" ref={searchRef}>
              <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Search products..."
                className="w-full rounded-full border-none bg-surface-container-low py-2 pl-10 pr-4 text-body-md outline-none focus:ring-2 focus:ring-primary-container"
              />

              {searchOpen && matchedProducts.length > 0 ? (
                <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-level3">
                  <div className="border-b border-outline-variant px-md py-2 text-label-sm uppercase tracking-wider text-on-surface-variant">
                    Matched Products
                  </div>
                  <div className="max-h-80 overflow-auto py-2">
                    {matchedProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => handleSearchSelect(product.id)}
                        className="flex w-full items-center gap-3 px-md py-sm text-left transition-colors hover:bg-surface-container-low"
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-12 w-12 rounded-lg object-contain bg-surface-container-low"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-body-md font-semibold text-on-surface">
                            {product.title}
                          </p>
                          <p className="truncate text-label-sm uppercase tracking-wider text-on-surface-variant">
                            {product.category}
                          </p>
                        </div>
                        <span className="text-body-md font-semibold text-primary">
                          ${Number(product.price || 0).toFixed(2)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchOpen && searchTerm.trim() ? (
                <div className="absolute left-0 top-full z-50 mt-2 w-full rounded-2xl border border-outline-variant bg-surface-container-lowest p-md shadow-level3">
                  <p className="text-body-md text-on-surface-variant">
                    No matching products found.
                  </p>
                </div>
              ) : null}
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
