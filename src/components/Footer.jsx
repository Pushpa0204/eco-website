import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { GiLeafSwirl } from "react-icons/gi";

export default function Footer() {
  return (
    <footer className="bg-eco-green-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <GiLeafSwirl className="text-eco-green-300" size={24} />
              <span className="text-2xl font-bold">EcoWear</span>
            </div>
            <p className="text-eco-green-200 text-sm">
              Sustainable fashion for a better tomorrow. We believe in creating
              beautiful clothing that respects both people and the planet.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-eco-green-200 hover:text-white transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-eco-green-200 hover:text-white transition-colors text-sm"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=men"
                  className="text-eco-green-200 hover:text-white transition-colors text-sm"
                >
                  Men&apos;s Collection
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=women"
                  className="text-eco-green-200 hover:text-white transition-colors text-sm"
                >
                  Women&apos;s Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-eco-green-200 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="#"
                className="text-eco-green-200 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="#"
                className="text-eco-green-200 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <FaTwitter size={24} />
              </a>
            </div>
            <p className="text-eco-green-200 text-sm mt-4">
              Join our community for sustainable fashion tips and updates.
            </p>
          </div>
        </div>

        <div className="border-t border-eco-green-700 mt-8 pt-8 text-center">
          <p className="text-eco-green-200 text-sm">
            © {new Date().getFullYear()} EcoWear. All rights reserved. Made with
            ❤️ for the planet.
          </p>
        </div>
      </div>
    </footer>
  );
}
