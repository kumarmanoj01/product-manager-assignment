import React, { useEffect, useState } from "react";
import initialProducts from "./data/initialProducts";
import ProductTable from "./components/ProductTable";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import SearchBar from "./components/SearchBar";
import ViewToggle from "./components/ViewToggle";
import Pagination from "./components/Pagination";

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [view, setView] = useState("table");

  // search + debounce
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const PER_PAGE = 5;

  /* SEARCH DEBOUNCE*/
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  /*  FILTER */
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const startIndex = (currentPage - 1) * PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + PER_PAGE
  );

  /*  ADD / UPDATE */
  const handleSave = (product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {
      setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
    }
    setEditingProduct(null);
    setShowForm(false);
  };

  /* DELETE */
  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  /* EDIT*/
  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container">
      <h1>Product Manager</h1>

      {/* TOP ACTION BAR */}
      <div className="controls">
        <button onClick={() => setShowForm(true)}>
          + Add Product
        </button>

        <SearchBar value={search} onChange={setSearch} />
        <ViewToggle view={view} setView={setView} />
      </div>

      {/* ADD / EDIT FORM (TOP) */}
      {showForm && (
        <ProductForm
          onSave={handleSave}
          editingProduct={editingProduct}
        />
      )}

      {/* TABLE / CARD */}
      {view === "table" ? (
        <ProductTable
          products={paginatedProducts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ) : (
        <div className="grid">
          {paginatedProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* PAGINATION */}
      <Pagination
        total={filteredProducts.length}
        perPage={PER_PAGE}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default App;
