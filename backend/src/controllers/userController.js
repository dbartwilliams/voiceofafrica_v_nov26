// controllers/userController.js
import { User } from "../models/User.js";

export const getUsers = async (req, res) => {
  try {
    const users = await User.find({})
      .select("name email username role avatar createdAt") // 🔒 safe fields only
      .sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (error) {
    console.error("Get users error:", error);
    res.status(500).json({
      message: "Failed to fetch users",
    });
  }
};
