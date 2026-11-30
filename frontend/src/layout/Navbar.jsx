import React, { useState } from 'react'
import { IoMenu } from "react-icons/io5";
import { IoIosCloseCircleOutline } from "react-icons/io";
// import { FaReact, FaNodeJs } from "react-icons/fa";
// import { SiExpress, SiMongodb } from "react-icons/si";
// import { SiAxios } from "react-icons/si";
// import { FaLayerGroup } from "react-icons/fa";
import {Link, NavLink } from "react-router-dom"
import { FaBloggerB } from "react-icons/fa6";
import { MdDashboard} from 'react-icons/md';

import { FaPen } from "react-icons/fa";
import Image from '../components/Image';
import { getAvatarPath } from '../util/imageKitHelper';
import {Adv} from "../components/Adv";

import { IoMdLogIn } from "react-icons/io";


import { useAuthStore } from "../store/authStore";

const Navbar = () => {
  const [mobileMenuIsOpen, setmobileMenuIsOpen] = useState(false)
  const { user, isAuthenticated, authResolved } = useAuthStore();

  // ✅ ADD: Show loading state while checking auth
  if (!authResolved) {
    return (
      <nav className='fixed top-0 w-full z-50 bg-slate-950/20 backdrop-blur-sm border-b border-gray-700'>
        <div className='max-w-7xl mx-auto px-4 h-20 flex items-center justify-between'>
          <div className="animate-pulse bg-gray-800 h-8 w-48 rounded"></div>
          <div className="animate-pulse bg-gray-800 h-8 w-24 rounded"></div>
        </div>
      </nav>
    );
  }

  return (
    <nav className='fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm border-b border-gray-700'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-14 m:h-16 lg:h-20'>


            <div className='flex items-center space-x-1 group cursor-pointer'>
              <div className=''>
                <img src="/verified.png" att="logo" 
                className='w-6 h-6 sm:w-8 sm:h-8 rounded-full' 
                />
              </div>

              <span className='text-lg sm:text-xl md:text-2xl font-bold'>
                {/* LOGO */}
                <Link to="/" className="flex items-center gap-4 text-2xl font-bold">
                <img src="voa_logo.png" alt="logo" />
                </Link>
              {/* <Link to="/" className='text-xl font-bold'>
                <span className='text-yellow-500'>VOICE</span>
                <span className='text-yellow-700'>Of</span>
                <span className='text-yellow-500'>AFRICA</span>
              </Link> */}
              </span>
              
            </div>

            <div className="flex items-center gap-3">

            {/* ******* */}
            <Adv />
            {/* ******* */}

            {/* <FaReact className="text-blue-500 w-6 h-6 hover:text-[#61DAFB] cursor-pointer" title="React" />
            <FaNodeJs className="text-white w-6 h-6 hover:text-[#68A063] cursor-pointer" title="Node.js" />
            <SiExpress className="text-yellow-500 w-6 h-6 hover:text-[#000000] cursor-pointer" title="Express" />
            <SiMongodb className="text-green-500 w-6 h-6 hover:text-[#47A248] cursor-pointer" title="MongoDB" />
            <SiAxios className="text-green-500 w-6 h-6 hover:text-[#47A248] cursor-pointer" title="Axios" />
            <FaLayerGroup className="text-red-500 w-5 h-5 hover:text-[#EF4444] cursor-pointer" title="TanStack Query" /> */}
       </div>
          
            <div className="hidden md:flex items-center space-x-4 lg:space-x-4">

            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex items-center text-sm lg:text-base transition
                ${isActive ? "text-[#1be415]" : "text-gray-300 hover:text-[#1be415]"}`
              }
            >
              <FaBloggerB className="w-5 h-5 mr-1" />
              BLOG
            </NavLink>

            <NavLink
              to="/feedback"
              className={({ isActive }) =>
                `flex items-center text-sm lg:text-base transition
                ${isActive ? "text-[#1be415]" : "text-gray-300 hover:text-[#1be415]"}`
              }
            >
              <MdDashboard className="w-5 h-5 mr-1" />
              FEEDBACK
            </NavLink>

            {authResolved && isAuthenticated && user && (
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `flex items-center gap-3 text-sm lg:text-base transition
                  ${isActive
                    ? "text-[#1be415]"
                    : "text-gray-300 hover:text-[#1be415]"}`
                }
              >
                {/* Dashboard icon + label (active-aware) */}
                <MdDashboard className="w-5 h-5" />
                <span className="mr-2">DASHBOARD</span>

                {/* User identity (NOT active-aware) */}
                <div className="flex items-center gap-2 text-gray-300">
                  <Image
                    src={getAvatarPath(user.userAvatar)}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover border border-gray-600"
                  />

                  <span className="hidden sm:inline font-medium">
                    {user.name}
                  </span>
                </div>
              </NavLink>
            )}

            {!isAuthenticated && (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `flex items-center text-sm lg:text-base transition
                ${isActive ? "text-[#1be415]" : "text-gray-300 hover:text-[#1be415]"}`
              }
            >
              <IoMdLogIn className="w-5 h-5 mr-1" />
              LOGIN
            </NavLink>
            
            )}
            {!isAuthenticated && (
            <NavLink
              to="/signup"
              className={({ isActive }) =>
                `flex items-center text-sm lg:text-base transition
                ${isActive ? "text-[#1be415]" : "text-gray-300 hover:text-[#1be415]"}`
              }
            >
              <FaPen className="w-5 h-5 mr-1" />
              JOIN
            </NavLink>
            
            )}
            </div>

         
            <button 
              onClick={() => setmobileMenuIsOpen((prev) => !prev)}
              className='md:hidden p-2 text-gray-300 hover:text-white'>

                {mobileMenuIsOpen ? (
                  <IoIosCloseCircleOutline className='w-6 h-6 sm:w-7 sm:h-7'/>
                  ) : (
                   <IoMenu className='w-6 h-6 sm:w-7 sm:h-7'/>
                  )}
            </button>
          
          </div> {/*end third div  */}
      </div> {/*end second div  */}


      {mobileMenuIsOpen && (
      <div className='md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 
      animate-in slide-in-from-top duration-300'>
        <div className='px-4 py-4 sm:py-6 space-y-3 sm:space-y-4'>
          <NavLink
              to="/"
              onClick={() => setmobileMenuIsOpen(false)}
              className={({ isActive }) =>
                `block text-sm transition
                ${isActive ? "text-[#1be415]" : "text-gray-300 hover:text-white"}`
              }
            >
              BLOG
          </NavLink>
          <NavLink
              to="/contact"
              onClick={() => setmobileMenuIsOpen(false)}
              className={({ isActive }) =>
                `block text-sm transition
                ${isActive ? "text-[#1be415]" : "text-gray-300 hover:text-white"}`
              }
            >
              CONTACT
          </NavLink>

          {authResolved && isAuthenticated && (
          <NavLink
              to="/profile"
              onClick={() => setmobileMenuIsOpen(false)}
              className={({ isActive }) =>
                `block text-sm transition
                ${isActive ? "text-[#1be415]" : "text-gray-300 hover:text-white"}`
              }
            >
              DASHBOARD
          </NavLink> 
          )}

          {!isAuthenticated && (
          <NavLink
              to="/login"
              onClick={() => setmobileMenuIsOpen(false)}
              className={({ isActive }) =>
                `block text-sm transition
                ${isActive ? "text-[#1be415]" : "text-gray-300 hover:text-white"}`
              }
            >
              LOGIN
          </NavLink> 
          )}
        </div>
      </div>
    )}
    </nav>
  );
}

export default Navbar 