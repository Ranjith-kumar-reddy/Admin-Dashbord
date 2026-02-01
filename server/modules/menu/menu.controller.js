import Menu from "./menu.model.js";

// GET all
export const getMenu = async (req, res) => {
  const menu = await Menu.find();
  res.json(menu);
};


export const createMenuItem = async (req, res) => {
  const item = await Menu.create(req.body);
  res.status(201).json(item);
};


export const updateMenuItem = async (req, res) => {
  const item = await Menu.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(item);
};


export const deleteMenuItem = async (req, res) => {
  await Menu.findByIdAndDelete(req.params.id);
  res.json({ message: "Item deleted" });
};


export const toggleAvailability = async (req, res) => {
  const item = await Menu.findById(req.params.id);
  item.isAvailable = !item.isAvailable;
  await item.save();
  res.json(item);
};


export const searchMenu = async (req, res) => {
  const { q } = req.query;
  const results = await Menu.find({ $text: { $search: q } });
  res.json(results);
};
