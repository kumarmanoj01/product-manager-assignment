<div className="container">
  <h2>Product Management</h2>

  <div className="top-controls">
    <input
      type="text"
      placeholder="Search product..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <button onClick={() => setView("table")}>Table</button>
    <button onClick={() => setView("card")}>Card</button>
  </div>

  {view === "table" ? (
    <ProductTable products={filteredProducts} />
  ) : (
    <ProductCard products={filteredProducts} />
  )}
</div>
