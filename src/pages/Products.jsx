import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Footwear",
    "Accessories",
  ];

  // Search and filter products
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  // Sort products
  if (sort === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="products-page container py-5">
      <div className="products-heading">
        <div>
          <h2>Explore Products</h2>
          <p>Discover products you'll love.</p>
        </div>

        <span className="product-count">
          {filteredProducts.length} Products
        </span>
      </div>

      {/* Search and Sorting */}
      <div className="product-toolbar">
        <div className="search-box">
          <i className="bi bi-search"></i>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="sort-select"
        >
          <option value="default">Default Sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Category Filter */}
      <div className="category-filters">
        {categories.map((item) => (
          <button
            key={item}
            className={`filter-btn ${category === item ? "active" : ""}`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="row g-4 mt-2">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <i className="bi bi-search display-4 text-muted"></i>
            <h4 className="mt-3">No Products Found</h4>
            <p>Try another search or category.</p>
            <button
              className="primary-btn"
              onClick={() => {
                setSearch("");
                setCategory("All");
                setSort("default");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
