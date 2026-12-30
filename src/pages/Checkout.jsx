import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addOrder } from "../features/orders/orderSlice";
import { clearCart } from "../features/cart/cartSlice";

function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "COD",
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryCharge = subtotal >= 1000 ? 0 : 50;
  const total = subtotal + deliveryCharge;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const order = {
      id: "ORD-" + Date.now(),
      items: [...cartItems],
      subtotal,
      deliveryCharge,
      total,
      payment: formData.payment,
      customer: { ...formData },
      address: `${formData.address}, ${formData.city} - ${formData.pincode}`,
      date: new Date().toLocaleDateString(),
      status: "Order Placed",
    };

    dispatch(addOrder(order));

    dispatch(clearCart());

    navigate("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <div className="container text-center py-5">
        <h3>Your cart is empty</h3>

        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/products")}
        >
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="container checkout-page">
      <h2>Checkout</h2>
      <p className="text-muted">Complete your order details</p>

      <div className="row g-4">
        {/* Customer Form */}
        <div className="col-lg-7">
          <div className="checkout-card">
            <h4>Customer Information</h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <h4 className="mt-4">Delivery Address</h4>

              <div className="mb-3">
                <label>Address</label>
                <textarea
                  className="form-control"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>City</label>
                  <input
                    type="text"
                    className="form-control"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Pincode</label>
                  <input
                    type="text"
                    className="form-control"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    pattern="[0-9]{6}"
                    maxLength="6"
                    required
                  />
                </div>
              </div>

              <h4 className="mt-4">Payment Method</h4>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={formData.payment === "COD"}
                  onChange={handleChange}
                />
                <label className="form-check-label">Cash on Delivery</label>
              </div>

              <div className="form-check mb-4">
                <input
                  className="form-check-input"
                  type="radio"
                  name="payment"
                  value="UPI"
                  checked={formData.payment === "UPI"}
                  onChange={handleChange}
                />
                <label className="form-check-label">
                  UPI Payment (Demo only)
                </label>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Place Order
              </button>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-lg-5">
          <div className="checkout-card order-summary">
            <h4>Order Summary</h4>

            {cartItems.map((item) => (
              <div className="summary-item" key={item.id}>
                <div>
                  <h6>{item.name}</h6>
                  <small>Qty: {item.quantity}</small>
                </div>

                <strong>₹{item.price * item.quantity}</strong>
              </div>
            ))}

            <hr />

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
              </span>
            </div>

            <hr />

            <div className="summary-row total-row">
              <strong>Total</strong>
              <strong>₹{total}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
