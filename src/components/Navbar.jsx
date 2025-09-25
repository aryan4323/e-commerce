import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

const categories = ["All", "Electronics", "Fashion", "Home", "Sports", "Beauty"];

const Navbar = ({ cartCount }) => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/products?search=${search}&category=${selectedCategory}`);
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-yellow-500">ShopEase 🛍️</Link>

        {/* Links */}
        <div className="flex flex-wrap gap-4 font-semibold">
          <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link to="/products" className="hover:text-yellow-400 transition">Products</Link>
          <Link to="/categories" className="hover:text-yellow-400 transition">Categories</Link>
          <Link to="/contact" className="hover:text-yellow-400 transition">Contact</Link>
          <Link to="/cart" className="hover:text-yellow-400 transition">Cart ({cartCount})</Link>
        </div>

        {/* Search */}
        <div className="flex flex-1 gap-2 items-center mt-2 sm:mt-0">
          <select
            className="p-2 rounded-l text-black bg-gray-200"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 p-2 rounded-r border border-gray-300"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button
            onClick={handleSearch}
            className="bg-yellow-500 text-gray-900 px-4 py-2 rounded hover:bg-yellow-600 transition font-semibold"
          >
            Search
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
