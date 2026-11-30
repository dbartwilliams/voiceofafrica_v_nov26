import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export const optionalVerifyToken = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) return next(); // 👈 public visitor

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.userId).select("-password");
  } catch (err) {
    // invalid token → treat as public
  }

  next();
};
