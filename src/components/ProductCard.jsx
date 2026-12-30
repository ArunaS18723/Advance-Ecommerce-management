import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";
import { addToCart } from "../features/cart/cartSlice";
function ProductCard({ product }) {
  //const { addToCart } = useCart();
  const dispatch = useDispatch();
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isWishlisted = wishlistItems.some((item) => item.id === product.id);
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />

        <span className="discount-badge">{discount}% OFF</span>

        <button
          className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={() => dispatch(toggleWishlist(product))}
        >
          <i
            className={`bi ${isWishlisted ? "bi-heart-fill" : "bi-heart"}`}
          ></i>
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <h5>{product.name}</h5>

        <div className="product-rating">
          <i className="bi bi-star-fill"></i>
          <span>{product.rating}</span>
        </div>

        <div className="product-price">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <del>₹{product.originalPrice.toLocaleString("en-IN")}</del>
        </div>

        {/* <button className="add-cart-btn" onClick={() => addToCart(product)}>
          <i className="bi bi-cart-plus"></i>
          Add to Cart
        </button> */}
        <button
          className="btn btn-primary w-100"
          onClick={() =>
            dispatch(
              addToCart({
                product,
                quantity: 1,
              }),
            )
          }
        >
          <i className="bi bi-cart-plus"></i>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
