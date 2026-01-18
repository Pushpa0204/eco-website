import { useState } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-eco-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-eco-green-600">
              EcoWear
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
            >
              Shop
            </Link>
            <Link
              to="/products?category=men"
              className="text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
            >
              Men
            </Link>
            <Link
              to="/products?category=women"
              className="text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
            >
              Women
            </Link>
            <Link
              to="/cart"
              className="flex items-center space-x-1 text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
            >
              <FiShoppingCart size={20} />
              <span>Cart</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700 hover:text-eco-green-600 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-eco-green-100">
            <Link
              to="/"
              className="block text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="block text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Shop
            </Link>
            <Link
              to="/products?category=men"
              className="block text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Men
            </Link>
            <Link
              to="/products?category=women"
              className="block text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              Women
            </Link>
            <Link
              to="/cart"
              className="flex items-center space-x-2 text-gray-700 hover:text-eco-green-600 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              <FiShoppingCart size={20} />
              <span>Cart</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
