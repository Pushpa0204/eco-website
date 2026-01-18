import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import { getProductsByCategory } from "../data/products";

export default function Products() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const filtered = getProductsByCategory(category);
    setFilteredProducts(filtered);
  }, [category]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-eco-green-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Products
          </h1>
          <p className="text-lg text-gray-600">
            Discover our complete collection of sustainable fashion
          </p>
        </div>

        <CategoryFilter />

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
