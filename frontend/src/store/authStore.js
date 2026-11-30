import { create } from "zustand";
import axios from "axios";


const isDev = import.meta.env.DEV; 

const api = axios.create({
  baseURL: 
    isDev 
      ? "http://localhost:7700/api/auth" 
      : "https://voiceofafrica.co.uk/api/auth",
  withCredentials: true,
});


export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  authResolved: false, 
  isLoading: false,
  isCheckingAuth: true,
  error: null,
  message: null,

  
  checkAuth: async () => {
    set({ isCheckingAuth: true, error: null });
    try {
      const res = await api.get("/check-auth");
      set({ 
        user: res.data.user,
        isAuthenticated: true, 
        isCheckingAuth: false, 
        authResolved: true 
      });
    } catch {
      set({
        user: null,
        error: null,
        isCheckingAuth: false,
        isAuthenticated: false,
        authResolved: true,
      });
    }
  },

  // LOGIN
  login: async (email, password) => {
    set({ isLoading: true, error: null });

    try {
      const res = await api.post("/login", { email, password });

      set({
        user: res.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (err) {
      set({
        error: err.response?.data?.message || "Error logging in",
        isLoading: false,
      });
      throw err;
    }
  },

  // SIGNUP
  signup: async (email, password, name) => {
    set({ isLoading: true, error: null });

    try {
      const res = await api.post("/signup", { email, password, name });

      set({
        user: res.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (err) {
      set({
        error: err.response?.data?.message || "Error signing up",
        isLoading: false,
      });
      throw err;
    }
  },


  // LOGOUT
  logout: async () => {
    try {
      await api.post("/auth/logout"); // Critical: hits backend to clear cookie
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      // Clear local state regardless
      set({ 
        user: null, 
        isAuthenticated: false, 
        isCheckingAuth: false,
        authResolved: true 
      });
      // Clear any persisted storage
      localStorage.removeItem('auth-storage');
    }
  },


  // EMAIL VERIFY
  verifyEmail: async (code) => {
    set({ isLoading: true, error: null });

    try {
      const res = await api.post("/verify-email", { code });

      set({
        user: res.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (err) {
      set({
        error: err.response?.data?.message || "Error verifying email",
        isLoading: false,
      });
      throw err;
    }
  },

  // PASSWORD RESET
  forgotPassword: async (email) => {
    set({ isLoading: true, error: null });

    try {
      const res = await api.post("/forgot-password", { email });
      set({ message: res.data.message, isLoading: false });
    } catch (err) {
      set({
        error: err.response?.data?.message || "Error sending reset email",
        isLoading: false,
      });
      throw err;
    }
  },

  resetPassword: async (token, password) => {
    set({ isLoading: true, error: null });

    try {
      const res = await api.post(`/reset-password/${token}`, { password });
      set({ message: res.data.message, isLoading: false });
    } catch (err) {
      set({
        error: err.response?.data?.message || "Error resetting password",
        isLoading: false,
      });
      throw err;
    }
  },
}));