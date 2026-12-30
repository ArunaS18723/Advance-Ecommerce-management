import { useSelector, useDispatch } from "react-redux";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";
import { useNavigate } from "react-router-dom";

function Wishlist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlistItems = useSelector((state) => state.wishlist.items);

  return (
    <div className="container wishlist-page">
      <h2>My Wishlist ❤️</h2>
      <p className="text-muted">Your favourite products</p>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <i className="bi bi-heart"></i>
          <h4>Your wishlist is empty</h4>
          <p>Add your favourite products here.</p>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/products")}
          >
            Explore Products
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {wishlistItems.map((product) => (
            <div className="col-md-4 col-lg-3" key={product.id}>
              <div className="card h-100">
                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                />

                <div className="card-body">
                  <h5>{product.name}</h5>
                  <h6>₹{product.price}</h6>

                  <button
                    className="btn btn-outline-danger w-100"
                    onClick={() => dispatch(toggleWishlist(product))}
                  >
                    <i className="bi bi-trash"></i> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
