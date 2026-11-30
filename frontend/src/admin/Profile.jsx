import React from 'react'
import Sidebar from './Sidebar'
import { Outlet } from "react-router-dom";

const Profile = () => {
  return (
    <div className='flex items-start justify-between gap-4 mb-4 py-4 mt-25'>

      {/* RIGHT SIDE */}
      <div className="w-1/6 pl-30">
          <Sidebar/>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-5/6 max-h-auto min-h-screen pr-40">
       <Outlet /> 
      </div>


    </div>
  )
}

export default Profile

// Profile.jsx
// import React from 'react';
// import { Outlet, Navigate } from "react-router-dom";
// import { useAuthStore } from "../store/authStore";
// import Sidebar from './Sidebar';

// const Profile = () => {
//   const { isAuthenticated } = useAuthStore();

//   if (!isAuthenticated) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return (
//     <div className='flex items-start justify-between gap-4 mb-4 py-4 mt-25'>
//       <div className="w-1/6 pl-30">
//           <Sidebar/>
//       </div>

//       <div className="w-5/6 max-h-auto min-h-screen pr-40">
//         <Outlet /> {/* Nested admin routes render here */}
//       </div>
//     </div>
//   )
// }

// export default Profile;
