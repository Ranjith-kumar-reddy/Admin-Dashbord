import { useState, useEffect } from "react";
import api from "../services/api";

const Menu = () => {
  const [menu, setMenu] = useState([]);
  const [message, setMessage] = useState("");
  const [type, setType] = useState(""); // success | error

  useEffect(() => {
    fetchMenu();
  }, []);

  // 🔄 FETCH MENU FROM BACKEND
  const fetchMenu = async () => {
    try {
      const res = await api.get("/menu");
      setMenu(res.data);
    } catch {
      setType("error");
      setMessage("❌ Failed to load menu");
      autoClear();
    }
  };

  const autoClear = () => {
    setTimeout(() => {
      setMessage("");
      setType("");
    }, 1000);
  };


  const changeAvailability = async (item) => {
    // Optimistic UI
    setMenu((prev) =>
      prev.map((m) =>
        m._id === item._id
          ? { ...m, isAvailable: !m.isAvailable }
          : m
      )
    );

    try {
      await api.patch(`/menu/${item._id}/availability`);
      setType("success");
      setMessage("✔ Availability updated");
      autoClear();
    } catch {
      // Rollback
      setMenu((prev) =>
        prev.map((m) => (m._id === item._id ? item : m))
      );
      setType("error");
      setMessage("✖ Failed to update availability");
      autoClear();
    }
  };


  const createOrder = async (item) => {
    if (!item.isAvailable) return;

    try {
      await api.post("/orders", {
        items: [{ menuItem: item._id, quantity: 1 }],
      });

      setType("success");
      setMessage("🛒 Order placed successfully");
      autoClear();
    } catch {
      setType("error");
      setMessage("❌ Order failed");
      autoClear();
    }
  };

  return (
    <div className="p-6">

      {message && (
        <div
          className={`mb-5 p-4 rounded-lg text-center font-semibold shadow ${
            type === "success"
              ? "bg-green-100 text-green-800 border border-green-300"
              : "bg-red-100 text-red-800 border border-red-300"
          }`}
        >
          {message}
        </div>
      )}


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menu.map((item) => (
          <div
            key={item._id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
          >

            <img
              src={item.image}
              alt={item.name}
              className="h-40 w-full object-cover rounded mb-3"
              onError={(e) =>
                (e.currentTarget.src =
                  "https://via.placeholder.com/400x300?text=Food+Image")
              }
            />

            {/* DETAILS */}
            <h3 className="font-bold text-lg">{item.name}</h3>
            <p className="text-sm text-gray-500">{item.category}</p>

            <p className="text-green-600 font-semibold mt-1">
              ₹{item.price}
            </p>

            {/* AVAILABILITY BUTTON (ADMIN) */}
            <button
              onClick={() => changeAvailability(item)}
              className={`mt-3 w-full py-2 rounded font-medium ${
                item.isAvailable
                  ? "bg-green-100 text-green-700 hover:bg-green-200"
                  : "bg-red-100 text-red-700 hover:bg-red-200"
              }`}
            >
              {item.isAvailable ? "Available" : "Unavailable"}
            </button>


            <button
              onClick={() => createOrder(item)}
              disabled={!item.isAvailable}
              className={`mt-2 w-full py-2 rounded text-white font-medium ${
                item.isAvailable
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {item.isAvailable ? "Order" : "Out of Stock"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
