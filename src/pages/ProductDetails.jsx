import { useParams, Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiShoppingCart } from "react-icons/fi";
import { getProductById } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-eco-green-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
          <Link
            to="/products"
            className="inline-block bg-eco-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-eco-green-700 transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-eco-green-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-eco-green-600 hover:text-eco-green-700 mb-8 transition-colors"
        >
          <FiArrowLeft size={20} className="mr-2" />
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden bg-eco-green-50 shadow-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-4">
              <span
                className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                  product.category === "men"
                    ? "bg-eco-green-100 text-eco-green-700"
                    : "bg-eco-beige-200 text-eco-beige-800"
                }`}
              >
                {product.category === "men" ? "Men" : "Women"}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {product.name}
            </h1>
            <p className="text-4xl font-bold text-eco-green-600 mb-8">
              ${product.price.toFixed(2)}
            </p>
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Description
              </h2>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>
            <div className="space-y-4">
              <button className="w-full bg-eco-green-600 text-white py-4 px-6 rounded-lg hover:bg-eco-green-700 transition-colors font-semibold text-lg flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
                <FiShoppingCart size={24} />
                <span>Add to Cart</span>
              </button>
              <div className="bg-eco-green-50 border border-eco-green-200 rounded-lg p-4">
                <p className="text-sm text-eco-green-800">
                  <strong>Eco-Friendly:</strong> This product is made from
                  sustainable materials and produced with environmental
                  consciousness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
