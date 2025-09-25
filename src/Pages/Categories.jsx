import React from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    id: 1,
    name: "Smartphones",
    img: "https://imgs.search.brave.com/WT_yEUQ6dTeL4CRdyHgx2Z1LgqK0bipXwcfi0A33dKo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzQxLzVk/LzkxLzQxNWQ5MTQ4/OTg1OWMxZDQ2NTcy/Yjk5MmU3OGIwMWVh/LmpwZw",
  },
  {
    id: 2,
    name: "Laptops",
    img: "https://imgs.search.brave.com/4GZzqJgLtQLyN6PMf8qn7Eztx4t3EHq8GjHXcCQs7lw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/Y3JlYXRlLnZpc3Rh/LmNvbS9hcGkvbWVk/aWEvc21hbGwvMTg1/NjIwNzMwL3N0b2Nr/LXBob3RvLW9uZS10/dXJuZWQtbGFwdG9w/LWRhcmstc3VyZmFj/ZQ",
  },
  {
    id: 3,
    name: "Fragrances",
    img: "https://imgs.search.brave.com/yZuXnh-N7LLHXcMcdNDhKpBmh40Cw1cwT0Diyu78pBI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzE1LzgxLzE3Lzcz/LzM2MF9GXzE1ODEx/NzczNTZfYVlIZTlt/dEMwZVVPU25tZU85/U0hZSHRQeTJOelFm/U3MuanBn",
  },
  {
    id: 4,
    name: "Skincare",
    img: "https://imgs.search.brave.com/7IYnM64xIS6E94_fYG-MaO52_var0xV8VGZtZU9c4I4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzhlLzli/LzljLzhlOWI5YzRl/YjI5Mzc0NGYwMmNk/Y2EwM2E1MzE4NGJl/LmpwZw",
  },
  {
    id: 5,
    name: "Home Appliances",
    img: "https://imgs.search.brave.com/MCJmPiPWjxZ52oucO7qToawdAdN4x7jlD9T6kIv1JTc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9ob21lLWFwcGxp/YW5jZXMtaG91c2Vo/b2xkLWtpdGNoZW4t/dGVjaG5pY3MtZW1w/dHktcm9vbS0zZC1p/bGx1c3RyYXRpb25f/NTA1MDgwLTE2OTcu/anBnP3NlbXQ9YWlz/X2h5YnJpZCZ3PTc0/MCZxPTgw",
  },
  {
    id: 6,
    name: "Toys",
    img: "https://imgs.search.brave.com/u4aoEFJ6Pk37dvieCXBRcrR6eFGa3jTj2fwNoVX4xO0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNDc3/OTM5MzExL3Bob3Rv/L3RveXMuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPVlUTW5Q/VHRFd2wtSEV5XzRj/TVh6dXNTcTQzbTFC/a1FoRzFycEw2RVZy/SG89",
  },
  {
    id: 7,
    name: "Fashion",
    img: "https://imgs.search.brave.com/kaoAJHp4HksNh4wzR1-md59rKQUZkfCl-ZJDZzZSByQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzEyLzgxLzIyLzA0/LzM2MF9GXzEyODEy/MjA0NjJfaW12OUFr/R0dnR01vTnkyQ2F2/eDU3TGwzRDdTWFRL/bk4uanBn",
  },
  {
    id: 8,
    name: "Sports",
    img: "https://imgs.search.brave.com/sEAzLOY9aNU5-u0x0QnXjUixytmL6Ee2AIGfAE6N1j4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAwLzE3LzMzLzU5/LzM2MF9GXzE3MzM1/OTc1X3dlekhzNzJP/UkwzQ1kyZEZMVmk5/WHRMeDRYRE9nWkJU/LmpwZw",
  },
];

const Categories = () => {
  const navigate = useNavigate();

  const handleClick = (categoryName) => {
    navigate(`/products?category=${categoryName}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Shop by Category</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="border rounded-lg shadow hover:shadow-xl p-4 text-center cursor-pointer transition duration-300"
            onClick={() => handleClick(cat.name)}
          >
            <img
              src={cat.img}
              alt={cat.name}
              className="w-full h-36 object-cover rounded mb-3"
            />
            <h2 className="font-semibold text-lg">{cat.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
