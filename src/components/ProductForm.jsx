// src/components/ProductForm.jsx
import React, { useState, useEffect } from "react";

const ProductForm = ({ initialData = {}, onSubmit, isUpdate = false }) => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    ...initialData,
  });

  useEffect(() => {
    setProduct({
      name: "",
      description: "",
      price: "",
      ...initialData,
    });
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: name === "price" ? value.replace(/[^\d.]/g, "") : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!product.name || !product.price) {
      alert("Name and Price are required.");
      return;
    }
    const formattedProduct = {
      ...product,
      price: parseFloat(product.price),
    };
    onSubmit(formattedProduct);
    if (!isUpdate) {
      setProduct({ name: "", description: "", price: "" });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="product-form bg-white shadow-xl rounded-2xl p-6 w-full max-w-md mx-auto mt-6"
    >
      <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        {isUpdate ? "Update Product" : "Create New Product"}
      </h3>

      {/* Name */}
      <div className="form-group mb-4">
        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
          Name:
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          placeholder="Enter product name"
        />
      </div>

      {/* Price */}
      <div className="form-group mb-4">
        <label htmlFor="price" className="block text-gray-700 font-medium mb-2">
          Price:
        </label>
        <input
          type="number"
          step="0.01"
          id="price"
          name="price"
          value={product.price}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          placeholder="₱0.00"
        />
      </div>

      {/* Description */}
      <div className="form-group mb-6">
        <label
          htmlFor="description"
          className="block text-gray-700 font-medium mb-2"
        >
          Description:
        </label>
        <textarea
          id="description"
          name="description"
          value={product.description || ""}
          onChange={handleChange}
          rows="4"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          placeholder="Enter product description"
        ></textarea>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className={`w-full py-3 rounded-lg text-white font-semibold transition-colors ${
          isUpdate
            ? "bg-blue-500 hover:bg-blue-600"
            : "bg-green-500 hover:bg-green-600"
        }`}
      >
        {isUpdate ? "Save Changes" : "Create Product"}
      </button>
    </form>
  );
};

export default ProductForm;
