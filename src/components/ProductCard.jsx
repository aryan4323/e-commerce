import React from "react";

const ProductCard = ({ product, addToCart }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:scale-105 cursor-pointer">
    <img src={product.thumbnail} alt={product.title} className="w-full h-52 object-cover" />
    <div className="p-4">
      <h3 className="text-lg font-semibold">{product.title}</h3>
      <p className="text-gray-600 mt-1">₹{product.price}</p>
      <button
        className="mt-3 w-full bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  </div>
);

export default ProductCard;
