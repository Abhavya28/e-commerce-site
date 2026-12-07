
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  UserRound,
  Menu,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/products" },
    { name: "Electronics", path: "/category/electronics" },
    { name: "Fashion", path: "/category/fashion" },
    { name: "Home & Living", path: "/category/home-living" },
  ];

  return (
    <header className="w-full bg-white border-b border-gray-200">

      {/* Top announcement bar */}
      <div className="bg-black text-white text-center py-2 text-xs tracking-wide">
        FREE SHIPPING ON ORDERS ABOVE ₹999
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="flex items-center justify-between h-20 gap-6">

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="shrink-0">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Shop<span className="text-orange-600">Sphere</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-orange-600"
                      : "text-gray-600 hover:text-orange-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xs items-center bg-gray-100 rounded-full px-4 py-2.5">
            <Search size={18} className="text-gray-500 shrink-0" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none border-none ml-2 w-full text-sm"
            />
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-4">

            <Link
              to="/wishlist"
              className="hidden sm:block text-gray-700 hover:text-orange-600"
              aria-label="Wishlist"
            >
              <Heart size={22} />
            </Link>

            <Link
              to="/cart"
              className="relative text-gray-700 hover:text-orange-600"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={22} />
              <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </Link>

            <Link
              to="/login"
              className="hidden sm:block text-gray-700 hover:text-orange-600"
              aria-label="Account"
            >
              <UserRound size={22} />
            </Link>

          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-100 flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-medium ${
                    isActive ? "text-orange-600" : "text-gray-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-gray-700"
            >
              My Account
            </Link>
          </nav>
        )}

      </div>
    </header>
  );
};

export default Navbar;
