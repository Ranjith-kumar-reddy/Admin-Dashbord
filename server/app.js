import express from "express";
import cors from "cors";

import menuRoutes from "./modules/menu/menu.routes.js";
import orderRoutes from "./modules/orders/order.routes.js";
import analyticsRoutes from "./modules/analytics/analytics.routes.js";

const app = express();

app.use(cors());
app.use(express.json());



app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.send("Restaurant Admin Backend Running");
});

export default app;
