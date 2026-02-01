const OrderCard = ({ order, index }) => {
    const total = order.items.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );

    return (
      <div className="bg-white rounded-xl shadow p-4">
        <div className="flex justify-between mb-2">
          <h2 className="font-semibold">
            Order #{index + 1}
          </h2>

          <span
            className={`px-3 py-1 rounded-full text-sm ${
              order.status === "Pending"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {order.status}
          </span>
        </div>

        <div className="border-t pt-3 space-y-2">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span>
                {item.menuItem.name} × {item.quantity}
              </span>
              <span>
                ₹{item.menuItem.price * item.quantity}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t mt-3 pt-3 flex justify-between font-semibold">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>
    );
  };

  export default OrderCard;
