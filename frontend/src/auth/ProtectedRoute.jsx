import React from 'react';
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const ProtectedRoute = ({ children }) => {
	const { isAuthenticated, authResolved } = useAuthStore();

 	// 1️⃣ Wait for auth to be fully resolved
	if (!authResolved) return null;
  
	// 2️⃣ Block if not authenticated
	if (!isAuthenticated) {
	  return <Navigate to="/unauthorized" replace />;
	}
  
	// 3️⃣ Allow access
	return children;
  };

  export default ProtectedRoute;



