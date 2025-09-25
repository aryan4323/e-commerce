import React, { useState, useEffect } from "react";

const Cart = ({ cart, removeFromCart }) => {
  const [quantities, setQuantities] = useState([]);

  useEffect(() => {
    // Initialize quantities for each cart item
    setQuantities(cart.map(() => 1));
  }, [cart]);

  const handleQuantityChange = (index, value) => {
    const newQuantities = [...quantities];
    newQuantities[index] = Math.max(1, value); // Minimum 1
    setQuantities(newQuantities);
  };

  const totalPrice = cart.reduce(
    (acc, item, i) => acc + item.price * (quantities[i] || 1),
    0
  );

  if (cart.length === 0)
    return (
      <div className="text-center mt-10 text-gray-600">
        <h2 className="text-3xl font-bold mb-4">Your Cart is Empty 🛒</h2>
        <p>Add some products to your cart to see them here.</p>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-6">🛒 Your Cart</h2>

      <div className="space-y-6">
        {cart.map((item, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-lg shadow"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-32 h-32 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-gray-600 mt-1">₹{item.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <span>Qty:</span>
              <input
                type="number"
                className="w-16 border p-1 rounded text-center"
                value={quantities[index]}
                onChange={(e) => handleQuantityChange(index, parseInt(e.target.value))}
              />
            </div>
            <button
              className="ml-auto text-red-600 font-semibold hover:underline"
              onClick={() => removeFromCart(index)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end items-center gap-4">
        <span className="text-xl font-bold">Total: ₹{totalPrice}</span>
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
