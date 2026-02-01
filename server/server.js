import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import express from "express";
import path from "path";

dotenv.config();
connectDB();

const PORT = process.env.PORT || 5000;

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
