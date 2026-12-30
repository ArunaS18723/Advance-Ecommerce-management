import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <span className="hero-tag">New Collection 2026</span>

              <h1>
                Discover Your
                <span> Perfect Style</span>
              </h1>

              <p>
                Explore our latest collections. Find products you love at
                amazing prices.
              </p>

              <Link to="/products" className="hero-btn">
                Shop Now <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            <div className="col-lg-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700"
                alt="Fashion collection"
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="category-section container">
        <div className="section-heading">
          <h2>Shop By Category</h2>
          <p>Explore our popular categories</p>
        </div>

        <div className="row g-4">
          {[
            { name: "Fashion", icon: "bi-handbag" },
            { name: "Electronics", icon: "bi-laptop" },
            { name: "Accessories", icon: "bi-watch" },
            { name: "Footwear", icon: "bi-house" },
          ].map((category) => (
            <div className="col-6 col-md-3" key={category.name}>
              <div className="category-card" >
                <i className={`bi ${category.icon}`}></i>
                <h5>{category.name}</h5>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section container">
        <div className="section-heading">
          <h2>Featured Products</h2>
          <p>Our best-selling products</p>
        </div>

        <div className="text-center">
          <Link to="/products" className="hero-btn">
            Explore Products
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
