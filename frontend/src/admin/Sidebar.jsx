import React, { useMemo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

import { MdDashboard, MdOutlineFavoriteBorder } from 'react-icons/md';
import { FaRegUser, FaUsers, FaListAlt } from 'react-icons/fa';
import { IoMdLogOut } from 'react-icons/io';

const baseLinks = [
  { name: 'Dashboard', to: '/profile', icon: MdDashboard, end: true },
  { name: 'Favourite', to: '/profile/favourite', icon: MdOutlineFavoriteBorder },
  { name: 'Liked', to: '/profile/liked', icon: FaRegUser },
];

const adminLinks = [
  { name: 'Manage Blogs',  to: '/profile/blogs', icon: FaListAlt },
  { name: 'Manage Cats',   to: '/profile/categories', icon: FaListAlt },
  { name: 'Manage Users',  to: '/profile/users', icon: FaUsers },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const links = useMemo(() => {
    const isAdmin = user?.role?.toLowerCase()?.trim() === 'admin';
    return isAdmin ? [...baseLinks, ...adminLinks] : baseLinks;
  }, [user?.role]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="flex flex-col w-full border-r border-gray-700 space-y-4 p-5">
      {links.map(({ name, to, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-all duration-300 ${
              isActive ? 'text-[#1be415]' : 'hover:text-[#1be415]'
            }`
          }
        >
          <Icon className="text-xl block sm:hidden" />
          <span className="hidden sm:block">{name}</span>
        </NavLink>
      ))}

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 hover:text-[#1be415] transition-all duration-300 cursor-pointer"
      >
        <IoMdLogOut className="text-xl block sm:hidden" />
        <span className="hidden sm:block">Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;
