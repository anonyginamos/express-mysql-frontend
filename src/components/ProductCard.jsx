// src/components/ProductCard.jsx
import React from "react";

const ProductCard = ({ product, onDelete, onEdit }) => {
  return (
    <div className="product-card">
      {/* Product Name */}
      <h4>{product.name}</h4>

      {/* Product Price */}
      <p className="price">
        ₱{parseFloat(product.price).toFixed(2)}
      </p>

      {/* Product Description */}
      <p className="description">
        {product.description}
      </p>

      {/* Actions */}
      <div className="actions" style={{ marginTop: "1rem" }}>
        <button
          className="btn-edit"
          onClick={() => onEdit(product)}
        >
          Edit
        </button>
        <button
          className="btn-delete"
          onClick={() => onDelete(product.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
