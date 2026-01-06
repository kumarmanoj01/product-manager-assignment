import React, { useEffect, useState } from "react";

function ProductForm({ onSave, editingProduct }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  useEffect(() => {
    if (editingProduct) setForm(editingProduct);
  }, [editingProduct]);

  const submit = (e) => {
    e.preventDefault();
    onSave(form);
    setForm({ name: "", price: "", category: "", stock: "", description: "" });
  };

  return (
    <form onSubmit={submit}>
      <h2>{editingProduct ? "Edit Product" : "Add Product"}</h2>

      <div className="form-grid">
        <input placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} required />

        <input type="number" placeholder="Price" value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })} required />

        <input placeholder="Category" value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })} required />

        <input type="number" placeholder="Stock" value={form.stock}
          onChange={e => setForm({ ...form, stock: e.target.value })} />

        <textarea placeholder="Description" value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })} />
      </div>

      <button type="submit">
        {editingProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}

export default ProductForm;
