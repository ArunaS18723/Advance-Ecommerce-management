import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-cart-x display-1 text-secondary"></i>

          <h4 className="mt-3">Your cart is empty!</h4>

          <p className="text-muted">Add some products to your cart.</p>

          <Link to="/products" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            {cartItems.map((item) => (
              <div className="card mb-3 p-3" key={item.id}>
                <div className="row align-items-center">
                  <div className="col-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid rounded"
                    />
                  </div>

                  <div className="col-6">
                    <h5>{item.name}</h5>

                    <p className="text-muted mb-1">₹{item.price}</p>

                    <div className="quantity-control">
                      <button
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => dispatch(increaseQuantity(item.id))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="col-3 text-end">
                    <strong>₹{item.price * item.quantity}</strong>

                    <button
                      className="btn btn-sm btn-outline-danger d-block mt-2 ms-auto"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      <i className="bi bi-trash"></i>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-4">
            <div className="card p-4">
              <h4>Order Summary</h4>

              <div className="d-flex justify-content-between mt-3">
                <span>Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>

              <div className="d-flex justify-content-between mt-3">
                <span>Shipping</span>
                <strong>Free</strong>
              </div>

              <hr />

              <div className="d-flex justify-content-between">
                <h5>Total</h5>
                <h5 className="text-primary">₹{subtotal}</h5>
              </div>

              <button
                className="btn btn-primary w-100 mt-3"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
