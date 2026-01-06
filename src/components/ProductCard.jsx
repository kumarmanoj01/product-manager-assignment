import React from "react";

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="product-card">
      <div className="card-header">
        <h3>{product.name}</h3>
        <span className="badge">{product.category}</span>
      </div>

      <div className="card-body">
        <p><strong>Price:</strong> ₹{product.price}</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <p className="desc">{product.description}</p>
      </div>

      <div className="card-actions">
        <button className="edit" onClick={() => onEdit(product)}>Edit</button>
        <button className="delete" onClick={() => onDelete(product.id)}>Delete</button>
      </div>
    </div>
  );
}

export default ProductCard;
