import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";
import products from "../data/products";
import { useState } from "react";
function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  // Find selected product
  const product = products.find((item) => item.id === Number(id));

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isWishlisted = wishlistItems.some((item) => item.id === product?.id);

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h3>Product Not Found</h3>
      </div>
    );
  }

  return (
    <div className="container product-details-page">
      <div className="row align-items-center g-5">
        {/* Product Image */}
        <div className="col-md-6">
          <div className="product-details-image">
            <img src={product.image} alt={product.name} />
          </div>
        </div>

        {/* Product Information */}
        <div className="col-md-6">
          <p className="text-muted">{product.category}</p>

          <h2>{product.name}</h2>

          <p>⭐ {product.rating} / 5</p>

          <h3 className="details-price">₹{product.price}</h3>
          <div className="quantity-section">
            <h6>Quantity</h6>

            <div className="quantity-box">
              <button
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              >
                -
              </button>

              <span>{quantity}</span>

              <button onClick={() => setQuantity((prev) => prev + 1)}>+</button>
            </div>
          </div>
          <p className="text-muted">
            <del>₹{product.originalPrice}</del>
          </p>

          <p>
            Experience quality and style with this product. A great choice for
            your everyday needs.
          </p>

          <div className="details-actions">
            <button
              className="btn btn-primary"
              onClick={() => dispatch(addToCart({ product, quantity }))}
            >
              <i className="bi bi-cart-plus"></i> Add to Cart
            </button>

            <button
              className="btn btn-outline-danger"
              onClick={() => dispatch(toggleWishlist(product))}
            >
              <i
                className={`bi ${isWishlisted ? "bi-heart-fill" : "bi-heart"}`}
              ></i>{" "}
              {isWishlisted ? "Remove Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
