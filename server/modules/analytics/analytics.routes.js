import express from "express";
import Order from "../orders/order.model.js"; // ✅ REQUIRED

const router = express.Router();

router.get("/top-sellers", async (req, res) => {
  try {
    const result = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.menuItem",
          totalQty: { $sum: "$items.quantity" },
        },
      },
      { $sort: { totalQty: -1 } },
      { $limit: 5 },
    ]);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Aggregation failed" });
  }
});

export default router;
