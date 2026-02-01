import mongoose from "mongoose";
import dotenv from "dotenv";
import Menu from "../modules/menu/menu.model.js";

dotenv.config();

const data = [
  { name: "Paneer Butter Masala", category: "Main Course", price: 220 },
  { name: "Chicken Biryani", category: "Main Course", price: 250 },
  { name: "Veg Fried Rice", category: "Main Course", price: 180 },
  { name: "Butter Naan", category: "Appetizer", price: 40 },
  { name: "Gulab Jamun", category: "Dessert", price: 90 },
  { name: "Ice Cream", category: "Dessert", price: 100 },
  { name: "Masala Dosa", category: "Main Course", price: 120 },
  { name: "Idli Sambar", category: "Main Course", price: 80 },
  { name: "Chicken 65", category: "Appetizer", price: 190 },
  { name: "Veg Manchurian", category: "Appetizer", price: 160 },
  { name: "French Fries", category: "Appetizer", price: 110 },
  { name: "Coke", category: "Beverage", price: 50 },
  { name: "Sprite", category: "Beverage", price: 50 },
  { name: "Cold Coffee", category: "Beverage", price: 120 },
  { name: "Brownie", category: "Dessert", price: 140 }
];

const seedMenu = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Menu.deleteMany();
    await Menu.insertMany(data);
    console.log("Menu data seeded successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedMenu();
