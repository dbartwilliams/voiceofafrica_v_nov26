import React from "react";
import { Routes, Route, Navigate, } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/authStore";
import MainLayout from "./layout/MainLayout"
import OtherLayout from "./layout/OtherLayout";

import EmailVerificationPage from "./auth/EmailVerificationPage";
import ProtectedRoute from "./auth/ProtectedRoute";
import RoleProtectedRoute from "./auth/RoleProtectedRoute";
import SignUpPage from "./auth/SignUpPage";
import LoginPage from "./auth/LoginPage";
import ResetPasswordPage from "./auth/ResetPasswordPage";
import ForgotPasswordPage from "./auth/ForgotPasswordPage";
import Feedback from "./components/Feedback";
import AllBlogs from "./pages/AllBlogs"
import SingleBlog from "./pages/SingleBlog";
import Home from "./pages/Home"
import Unauthorized from "./components/Unauthorized";


import Profile from "./admin/Profile";
import Dashboard from "./admin/Dashboard";
import Favourite from "./admin/Favourite";
import Liked from "./admin/Liked";

// Manage blogs
import ManageBlogs from "./admin/ManageBlogs";
// import AddBlog from "./admin/AddBlog";
import EditBlog from "./admin/EditBlog";

// Manage categories
import ManageCategories from "./admin/ManageCategories";
import AddCategory from "./admin/AddCategory";
import EditCategory from "./admin/EditCategory";

// Manage users
import ManageUsers from "./admin/ManageUsers";
import BlogsByCategory from "./components/BlogsByCategory";
import BlogsByUser from "./components/BlogsByUser";
import LegalDownloads from "./components/LegalDownloads";
import TermsConditions from "./components/TermsConditions";

const RedirectAuthenticatedUser = ({ children }) => {
	const { isAuthenticated, user } = useAuthStore();

	if (isAuthenticated && user.isVerified) {
		return <Navigate to='/' replace />;
	}

	return children;
}


function App() {
	  
  return (
    <div className="App">
      <Routes>

        {/* ================= PUBLIC / MISC ================= */}
        <Route path="/" element={<OtherLayout />}>
          <Route path="unauthorized" element={<Unauthorized />} />
        </Route>

        {/* ================= MAIN PUBLIC LAYOUT ================= */}
        <Route path="/" element={<MainLayout />}>

          {/* public */}
          <Route index element={<Home />} />
          <Route path="all-blogs" element={<AllBlogs />} />
          <Route path="blog/:slug" element={<SingleBlog />} />
          <Route path="category/:slug" element={<BlogsByCategory />} />
          <Route path="blogs/user/:userId" element={<BlogsByUser />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="termsconditions" element={<TermsConditions />} />
          <Route
            path="legaldownloads"
            element={<LegalDownloads fileName="LegalDownloads" />}
          />

          {/* ================= USER (AUTH REQUIRED) ================= */}
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="favourite" element={<Favourite />} />
            <Route path="liked" element={<Liked />} />

            {/* ================= ADMIN (ROLE REQUIRED) ================= */}
            <Route
              path="blogs"
              element={
                <RoleProtectedRoute allowedRoles={["admin"]}>
                  <ManageBlogs />
                </RoleProtectedRoute>
              }
            />
            <Route
              path="blogs/edit/:slug"
              element={
                <RoleProtectedRoute allowedRoles={["admin"]}>
                  <EditBlog />
                </RoleProtectedRoute>
              }
            />
            <Route
              path="categories"
              element={
                <RoleProtectedRoute allowedRoles={["admin"]}>
                  <ManageCategories />
                </RoleProtectedRoute>
              }
            />
            <Route
              path="addcategories"
              element={
                <RoleProtectedRoute allowedRoles={["admin"]}>
                  <AddCategory />
                </RoleProtectedRoute>
              }
            />
            <Route
              path="categories/edit/:id"
              element={
                <RoleProtectedRoute allowedRoles={["admin"]}>
                  <EditCategory />
                </RoleProtectedRoute>
              }
            />
            <Route
              path="users"
              element={
                <RoleProtectedRoute allowedRoles={["admin"]}>
                  <ManageUsers />
                </RoleProtectedRoute>
              }
            />
          </Route>
        </Route>

        {/* ================= AUTH PAGES ================= */}
        <Route
          path="/login"
          element={
            <RedirectAuthenticatedUser>
              <LoginPage />
            </RedirectAuthenticatedUser>
          }
        />
        <Route
          path="/signup"
          element={
            <RedirectAuthenticatedUser>
              <SignUpPage />
            </RedirectAuthenticatedUser>
          }
        />
        <Route
          path="/verify-email"
          element={
            <RedirectAuthenticatedUser>
              <EmailVerificationPage />
            </RedirectAuthenticatedUser>
          }
        />
        <Route
          path="/reset-password/:token"
          element={
            <RedirectAuthenticatedUser>
              <ResetPasswordPage />
            </RedirectAuthenticatedUser>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <RedirectAuthenticatedUser>
              <ForgotPasswordPage />
            </RedirectAuthenticatedUser>
          }
        />
      </Routes>

      <Toaster />
    </div>
  );
}

export default App;
