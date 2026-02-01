import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

const Analytics = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/analytics/top-sellers").then(res => setData(res.data));
  }, []);

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Top Sellers</h1>

      {data.length === 0 ? (
        <p>No analytics data yet</p>
      ) : (
        data.map(item => (
          <div key={item._id} className="bg-white p-4 mb-3 rounded shadow">
            <p>Item ID: {item._id}</p>
            <p>Total Sold: {item.totalQty}</p>
          </div>
        ))
      )}
    </Layout>
  );
};

export default Analytics;
