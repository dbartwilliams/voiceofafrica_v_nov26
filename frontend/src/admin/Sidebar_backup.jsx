
import React from 'react';
import { MdDashboard, MdOutlineFavoriteBorder } from 'react-icons/md';
import { FaRegUser } from "react-icons/fa";
import { NavLink,useNavigate  } from 'react-router-dom';
import { IoMdLogOut } from "react-icons/io";
import { FaListAlt } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { useAuthStore } from "../store/authStore"; 

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    navigate('/');  // Redirect to home
  };

  const SidebarLinks = [
    { name: 'Dashboard', to: '/profile', icon: MdDashboard, end: true },
    { name: 'Favourite', to: '/profile/favourite', icon: MdOutlineFavoriteBorder },
    { name: 'Liked', to: '/profile/liked', icon: FaRegUser },
    
    { name: 'MgerUsers', to: '/profile/users', icon: FaUsers },
    { name: 'MgeBlogs ', to: '/profile/blogs', icon: FaUsers },
    { name: 'MgerCats', to: '/profile/categories', icon: FaListAlt },
  
  ];


  return (
    <div className="flex flex-col w-full border-r border-gray-700 space-y-4 p-5">
      {SidebarLinks.map((item, i) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={i}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 transition-all duration-300 ${
                isActive ? 'text-[#1be415]' : 'hover:text-[#1be415]'
              }`
            }
          >
            {/* Icon: visible only on small screens */}
            <Icon className="text-xl block sm:hidden" />

            {/* Text: hidden on small screens */}
            <span className="hidden sm:block">{item.name}</span>
          </NavLink>
        );
      })}

      {/* Logout */}
      <button onClick={handleLogout}
        className="flex items-center gap-3 hover:text-[#1be415] transition-all duration-300 cursor-pointer">
        <IoMdLogOut className="text-xl block sm:hidden" />
        <span className="hidden sm:block">
          Logout
        </span>
      </button>
    </div>
  );
};

export default Sidebar;
