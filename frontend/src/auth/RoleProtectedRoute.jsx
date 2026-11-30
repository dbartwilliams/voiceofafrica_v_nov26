import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

/**
 * Only allows users with specific roles
 * @param {Array} allowedRoles
 */
const RoleProtectedRoute = ({ allowedRoles = [], children }) => {
  const { user, authResolved } = useAuthStore();

  // 1️⃣ Wait until auth state is resolved
  if (!authResolved) return null; // or spinner

  // 2️⃣ Normalize roles to lowercase
  const userRole = user?.role?.toLowerCase()?.trim();
  const allowed = allowedRoles.map((r) => r.toLowerCase());

  // 3️⃣ Block if no user or role not allowed
  if (!user || !allowed.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // 4️⃣ Render child components
  return children;
};

export default RoleProtectedRoute;






// import React from "react";
// import { Navigate } from "react-router-dom";
// import { useAuthStore } from "../store/authStore";

// const RoleProtectedRoute = ({ allowedRoles = [], children }) => {
//   const { user, authResolved } = useAuthStore();

//   if (!authResolved) return null;

//   const role = user?.role?.toLowerCase();
//   const allowed = allowedRoles.map(r => r.toLowerCase());

//   if (!user || !allowed.includes(role)) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return children;
// };
// export default RoleProtectedRoute;



