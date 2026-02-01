import { useEffect, useState } from "react";
import api from "../services/api";

const Home = () => {
  const [stats, setStats] = useState({
    menuCount: 0,
    ordersCount: 0,
    outOfStock: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const menuRes = await api.get("/menu");
    const orderRes = await api.get("/orders");

    const outOfStockItems = menuRes.data.filter(
      (item) => !item.isAvailable
    );

    setStats({
      menuCount: menuRes.data.length,
      ordersCount: orderRes.data.length,
      outOfStock: outOfStockItems.length,
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Dashboard of Various Items
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Menu Items" value={stats.menuCount} color="blue" />
        <StatCard title="Total Orders" value={stats.ordersCount} color="green" />
        <StatCard title="Out of Stock" value={stats.outOfStock} color="red" />
      </div>

      <div className="mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold text-lg mb-2">
          Quick Actions
        </h2>
        <ul className="text-gray-600 list-disc pl-5 space-y-1">
          <li>Update unavailable items</li>
          <li>Check pending orders</li>
          <li>Review best-selling dishes</li>
        </ul>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color }) => {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <div className={`p-6 rounded-xl shadow ${colors[color]}`}>
      <p className="text-sm">{title}</p>
      <h2 className="text-3xl font-bold">{value}</h2>
    </div>
  );
};

export default Home;
