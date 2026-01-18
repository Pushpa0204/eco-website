export const products = [
  {
    id: "1",
    name: "Men Organic Cotton T-Shirt",
    price: 29.99,
    category: "men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop",
    description: "Comfortable and sustainable organic cotton t-shirt. Made from 100% organic cotton, this t-shirt is perfect for everyday wear. Soft, breathable, and eco-friendly.",
  },
  {
    id: "2",
    name: "Men Linen Shirt",
    price: 49.99,
    category: "men",
    image: "https://images.unsplash.com/photo-1594938291221-94f313b0e69a?w=800&h=800&fit=crop",
    description: "Elegant linen shirt made from sustainable linen fabric. Perfect for both casual and semi-formal occasions. Lightweight and naturally breathable.",
  },
  {
    id: "3",
    name: "Men Eco Denim Jeans",
    price: 79.99,
    category: "men",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=800&fit=crop",
    description: "Sustainable denim jeans made with eco-friendly processes. Durable, comfortable, and stylish. Perfect fit for everyday wear.",
  },
  {
    id: "4",
    name: "Men Hemp Fabric Hoodie",
    price: 69.99,
    category: "men",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop",
    description: "Cozy hoodie made from sustainable hemp fabric. Warm, comfortable, and environmentally conscious. Perfect for cool weather.",
  },
  {
    id: "5",
    name: "Men Bamboo Fiber Shorts",
    price: 39.99,
    category: "men",
    image: "https://images.unsplash.com/photo-1506629905607-0c0b0c0c0c0c?w=800&h=800&fit=crop",
    description: "Lightweight shorts made from bamboo fiber. Soft, moisture-wicking, and perfect for summer. Sustainable and comfortable.",
  },
  {
    id: "6",
    name: "Women Cotton Kurti",
    price: 44.99,
    category: "women",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=800&fit=crop",
    description: "Beautiful kurti made from sustainable cotton fabrics. Comfortable, elegant, and perfect for any occasion. Ethically produced with eco-friendly materials.",
  },
  {
    id: "7",
    name: "Women Sustainable Dress",
    price: 59.99,
    category: "women",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=800&fit=crop",
    description: "Elegant dress made from 100% organic cotton. Flowing, comfortable, and perfect for summer. Sustainable fashion at its finest.",
  },
  {
    id: "8",
    name: "Women Hemp Fabric Top",
    price: 34.99,
    category: "women",
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&h=800&fit=crop",
    description: "Stylish top made from sustainable hemp fabric. Soft, breathable, and versatile. Perfect for layering or wearing alone.",
  },
  {
    id: "9",
    name: "Women Linen Midi Skirt",
    price: 54.99,
    category: "women",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=800&fit=crop",
    description: "Chic midi skirt made from sustainable linen. Flattering fit, comfortable fabric, and timeless style. Perfect for any season.",
  },
  {
    id: "10",
    name: "Women Organic Cotton Jumpsuit",
    price: 64.99,
    category: "women",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=800&fit=crop",
    description: "Stylish jumpsuit made from organic cotton. Comfortable, versatile, and eco-friendly. Perfect for both casual and dressy occasions.",
  },
];

export function getProductById(id) {
  return products.find((product) => product.id === id);
}

export function getProductsByCategory(category) {
  if (category === "all") {
    return products;
  }
  return products.filter((product) => product.category === category);
}
