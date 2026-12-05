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
