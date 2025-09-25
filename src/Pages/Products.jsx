import React, { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";
import Loader from "../Components/Loader";
import { useLocation } from "react-router-dom";

const PRODUCTS_PER_PAGE = 20;

const Products = ({ addToCart }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search") || "";
  const categoryFilter = searchParams.get("category") || "";

  useEffect(() => {
    setLoading(true);

    // Fetch all products from dummyjson
    fetch("https://dummyjson.com/products?limit=200")
      .then((res) => res.json())
      .then((data) => {
        let products = data.products;

        // Filter by category
        if (categoryFilter && categoryFilter !== "All") {
          products = products.filter((p) =>
            p.category.toLowerCase().includes(categoryFilter.toLowerCase())
          );
        }

        // Filter by search
        if (searchQuery) {
          products = products.filter((p) =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        setAllProducts(products);
        setLoading(false);
        setCurrentPage(1);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, [searchQuery, categoryFilter]);

  if (loading) return <Loader />;

  const totalPages = Math.ceil(allProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = allProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-4">
        {categoryFilter ? `${categoryFilter} Products` : "All Products"}
      </h2>

      {currentProducts.length === 0 && (
        <p className="text-gray-600">No products found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-3">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            className={`px-3 py-1 rounded ${
              page === currentPage ? "bg-yellow-500 text-gray-900" : "bg-gray-200"
            }`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Products;
