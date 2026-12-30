import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  const orders = useSelector((state) => state.orders.orders);

  const order = orders[orders.length - 1];

  if (!order) {
    return (
      <div className="container text-center py-5">
        <h3>No order found</h3>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/products")}
        >
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="container order-success-page">
      <div className="success-card">
        <div className="success-icon">
          <i className="bi bi-check-lg"></i>
        </div>

        <h2>Order Placed Successfully!</h2>

        <p className="text-muted">
          Thank you for shopping with us. Your order has been confirmed.
        </p>

        <div className="order-id">
          Order ID: <strong>{order.id}</strong>
        </div>

        <div className="order-details">
          <h4>Order Summary</h4>

          {order.items.map((item) => (
            <div className="success-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <hr />

          <div className="success-item">
            <span>Subtotal</span>
            <strong>₹{order.subtotal}</strong>
          </div>

          <div className="success-item">
            <span>Delivery</span>
            <strong>
              {order.deliveryCharge === 0 ? "FREE" : `₹${order.deliveryCharge}`}
            </strong>
          </div>

          <div className="success-item final-total">
            <strong>Total Paid / Payable</strong>
            <strong>₹{order.total}</strong>
          </div>

          <p className="text-muted mt-3">Payment Method: {order.payment}</p>

          <p className="text-muted">Delivery Address: {order.address}</p>
        </div>

        <button
          className="btn btn-primary mt-4"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;
