import mongoose from "mongoose";
import dotenv from "dotenv";
import Order from "../modules/orders/order.model.js";

dotenv.config();

const orders = [
  {
    items: [
      {
        menuItem: new mongoose.Types.ObjectId("PASTE_MENU_ID_1"),
        quantity: 3
      }
    ],
    status: "Completed"
  },
  {
    items: [
      {
        menuItem: new mongoose.Types.ObjectId("PASTE_MENU_ID_2"),
        quantity: 2
      }
    ],
    status: "Completed"
  }
];

const seedOrders = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Order.deleteMany();
    await Order.insertMany(orders);
    console.log("Orders seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("SEED ERROR:", error.message);
    process.exit(1);
  }
};

seedOrders();
