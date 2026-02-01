import { useEffect, useState } from "react";
import api from "../services/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔹 FETCH ORDERS FROM BACKEND
  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (error) {
      console.error("Failed to fetch orders");
    }
  };

  // 🔹 TOTAL FOR SINGLE ORDER
  const calculateOrderTotal = (items) => {
    return items.reduce(
      (sum, item) =>
        sum + item.menuItem.price * item.quantity,
      0
    );
  };

  // 🔹 OVERALL TOTAL (ALL ORDERS)
  const calculateOverallTotal = () => {
    return orders.reduce((grandTotal, order) => {
      return grandTotal + calculateOrderTotal(order.items);
    }, 0);
  };

  return (
    <div className="p-6">
      {/* PAGE TITLE */}
      <h1 className="text-2xl font-bold mb-4">Orders</h1>

      {/* OVERALL AMOUNT */}
      <div className="mb-6 p-4 bg-green-100 rounded-xl flex justify-between items-center">
        <span className="text-lg font-semibold text-green-800">
          Overall Revenue
        </span>
        <span className="text-2xl font-bold text-green-900">
          ₹{calculateOverallTotal()}
        </span>
      </div>

      {/* ORDERS LIST */}
      <div className="space-y-4">
        {orders.length === 0 && (
          <p className="text-gray-500">No orders yet</p>
        )}

        {orders.map((order) => {
          const orderTotal = calculateOrderTotal(order.items);

          return (
            <div
              key={order._id}
              className="bg-white p-4 rounded-xl shadow"
            >
              {/* STATUS */}
              <p className="font-semibold mb-3">
                Status:{" "}
                <span className="text-blue-600">
                  {order.status}
                </span>
              </p>

              {/* ITEMS */}
              <ul className="text-sm text-gray-700 space-y-1 mb-3">
                {order.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex justify-between"
                  >
                    <span>
                      {item.menuItem.name} × {item.quantity}
                    </span>
                    <span>
                      ₹
                      {item.menuItem.price *
                        item.quantity}
                    </span>
                  </li>
                ))}
              </ul>

              {/* ORDER TOTAL */}
              <div className="border-t pt-2 font-bold flex justify-between">
                <span>Total</span>
                <span>₹{orderTotal}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;
