import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-eco-green-50 via-white to-eco-beige-50 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Sustainable Fashion for a{" "}
            <span className="text-eco-green-600">Better Tomorrow</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Eco-friendly clothing for men & women. Style meets sustainability
            in every piece we create.
          </p>
          <Link
            to="/products"
            className="inline-block bg-eco-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-eco-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
