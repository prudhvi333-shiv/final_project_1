const User = require("../models/User");

const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await User.create({ name, email, password, role });
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: "Failed to create user", error: error.message });
  }
};

const getOrCreateDemoUser = async (_req, res) => {
  try {
    let user = await User.findOne({ email: "demo@handloom.com" });
    if (!user) {
      user = await User.create({
        name: "Demo User",
        email: "demo@handloom.com",
        password: "demo123",
        role: "customer",
      });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch demo user", error: error.message });
  }
};

module.exports = { createUser, getOrCreateDemoUser };
