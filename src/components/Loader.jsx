import React from "react";

const Loader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="w-14 h-14 border-4 border-yellow-500 border-t-gray-200 rounded-full animate-spin"></div>
    <span className="ml-3 text-gray-700 font-semibold text-lg">Loading...</span>
  </div>
);

export default Loader;
