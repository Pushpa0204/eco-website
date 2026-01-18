import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-eco-green-100">
      <Link to={`/products/${product.id}`}>
        <div className="relative h-64 w-full overflow-hidden bg-eco-green-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-5">
          <div className="mb-2">
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                product.category === "men"
                  ? "bg-eco-green-100 text-eco-green-700"
                  : "bg-eco-beige-200 text-eco-beige-800"
              }`}
            >
              {product.category === "men" ? "Men" : "Women"}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-eco-green-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-2xl font-bold text-eco-green-600 mb-4">
            ${product.price.toFixed(2)}
          </p>
          <button className="w-full bg-eco-green-600 text-white py-2 px-4 rounded-lg hover:bg-eco-green-700 transition-colors font-medium">
            View Details
          </button>
        </div>
      </Link>
    </div>
  );
}
