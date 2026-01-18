import { useNavigate, useSearchParams } from "react-router-dom";

export default function CategoryFilter() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get("category") || "all";

  const categories = [
    { value: "all", label: "All Products" },
    { value: "men", label: "Men" },
    { value: "women", label: "Women" },
  ];

  const handleCategoryChange = (category) => {
    if (category === "all") {
      navigate("/products");
    } else {
      navigate(`/products?category=${category}`);
    }
  };

  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => handleCategoryChange(category.value)}
          className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
            currentCategory === category.value
              ? "bg-eco-green-600 text-white shadow-md"
              : "bg-white text-gray-700 hover:bg-eco-green-50 hover:text-eco-green-600 border border-eco-green-200"
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
