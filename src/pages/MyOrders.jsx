import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function MyOrders() {
  const navigate = useNavigate();

  const orders = useSelector((state) => state.orders.orders);

  return (
    <div className="container my-orders-page">
      <h2>My Orders</h2>

      <p className="text-muted">Track and manage your orders</p>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <i className="bi bi-box-seam"></i>

          <h4>No Orders Yet</h4>

          <p>You haven't placed any orders.</p>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/products")}
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <div>
                  <h5>Order ID: {order.id}</h5>
                  <small>Date: {order.date}</small>
                </div>

                <span className="order-status">
                  {order.status || "Order Placed"}
                </span>
              </div>

              <hr />

              {order.items.map((item) => (
                <div className="order-product" key={item.id}>
                  <div>
                    <h6>{item.name}</h6>
                    <small>Quantity: {item.quantity}</small>
                  </div>

                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}

              <hr />

              <div className="order-footer">
                <div>
                  <small>Payment Method</small>
                  <p>{order.payment}</p>
                </div>

                <div>
                  <small>Total Amount</small>
                  <h5>₹{order.total}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
