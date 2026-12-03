import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom';
import Navbar from "./Navbar";
import CTA from './CTA';
import Footer from "./Footer";
import { useAuthStore } from '../store/authStore';


const MainLayout = () => {
  const { authResolved, checkAuth } = useAuthStore();

  useEffect(() => {
    if (!authResolved) checkAuth();
  }, [authResolved, checkAuth]);

    return (
        <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
        <Navbar/>
  
        <main className='my-4'>
          <Outlet />
        </main>
  
        <CTA />
        <Footer/>
      </div>
    );
  };

export default MainLayout