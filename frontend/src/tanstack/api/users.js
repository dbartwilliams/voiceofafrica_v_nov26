// API abstraction layer (tanstack/api/users.js)

import api from "../lib/api";

// Get all users
export const getAllUsers = async () => {
    const { data } = await api.get("/users");
    return data; // ← should already be users[]
  };