import { NavLink } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";

const links = [
  { label: "Home", to: "/", end: true },
  { label: "Products", to: "/products" },
  { label: "About", to: "/about" },
];

function Navbar() {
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
          <NavLink
            to="/profile"
            aria-label="Account"
            className={({ isActive }) =>
              `rounded-full p-2 transition-colors hover:bg-surface-container ${
                isActive ? "bg-surface-container" : ""
              }`
            }
          >
            <FiUser className="text-primary" />
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
