import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiShoppingBag, FiArrowLeft } from "react-icons/fi";
import { products } from "../data/products";

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // Load cart from localStorage (for demo purposes, we'll use sample data)
    // In a real app, this would come from a state management solution
    const sampleCart = [
      { product: products[0], quantity: 2 },
      { product: products[3], quantity: 1 },
    ];
    setCartItems(sampleCart);
  }, []);

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(productId);
      return;
    }
    setCartItems((items) =>
      items.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeItem = (productId) => {
    setCartItems((items) =>
      items.filter((item) => item.product.id !== productId)
    );
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-eco-green-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-eco-green-600 hover:text-eco-green-700 mb-8 transition-colors"
        >
          <FiArrowLeft size={20} className="mr-2" />
          Continue Shopping
        </button>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <FiShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">
              Start adding some sustainable fashion to your cart!
            </p>
            <Link
              to="/products"
              className="inline-block bg-eco-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-eco-green-700 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white rounded-2xl shadow-sm p-6 border border-eco-green-100"
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to={`/products/${item.product.id}`}
                      className="relative w-full sm:w-32 h-32 rounded-lg overflow-hidden bg-eco-green-50 flex-shrink-0"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link
                            to={`/products/${item.product.id}`}
                            className="text-lg font-semibold text-gray-900 hover:text-eco-green-600 transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-eco-green-600 font-semibold mt-1">
                            ${item.product.price.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          aria-label="Remove item"
                        >
                          <FiTrash2 size={20} />
                        </button>
                      </div>
                      <div className="flex items-center space-x-4 mt-4">
                        <label className="text-sm text-gray-600">Quantity:</label>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="w-8 h-8 rounded-lg border border-eco-green-200 text-eco-green-600 hover:bg-eco-green-50 transition-colors font-semibold"
                          >
                            -
                          </button>
                          <span className="w-12 text-center font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="w-8 h-8 rounded-lg border border-eco-green-200 text-eco-green-600 hover:bg-eco-green-50 transition-colors font-semibold"
                          >
                            +
                          </button>
                        </div>
                        <div className="ml-auto">
                          <p className="text-lg font-bold text-gray-900">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-eco-green-100 sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Order Summary
                </h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-eco-green-200 pt-4">
                    <div className="flex justify-between text-xl font-bold text-gray-900">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-eco-green-600 text-white py-4 px-6 rounded-lg hover:bg-eco-green-700 transition-colors font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
                  Proceed to Checkout
                </button>
                <p className="text-xs text-gray-500 text-center mt-4">
                  This is a demo. Checkout functionality is not implemented.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
