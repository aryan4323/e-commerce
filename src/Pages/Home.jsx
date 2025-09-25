import React, { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";
import Loader from "../Components/Loader";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=12")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-blue-600 text-white rounded-lg p-10 mb-6 text-center">
        <h1 className="text-4xl font-bold mb-2">Welcome to ShopEase 🛍️</h1>
        <p className="text-lg">Find your favorite products at best prices!</p>
      </div>

      {/* Featured Products */}
      <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={() => {}} />
        ))}
      </div>
    </div>
  );
};

export default Home;
