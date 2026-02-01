import Menu from "./menu.model.js";

export const getMenu = async (req, res) => {
  const menu = await Menu.find();
  res.json(menu);
};

export const createMenuItem = async (req, res) => {
  const item = await Menu.create(req.body);
  res.status(201).json(item);
};

export const toggleAvailability = async (req, res) => {
    const { id } = req.params;

    const item = await Menu.findById(id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.isAvailable = !item.isAvailable;
    await item.save();

    res.json(item);
  };
