import React from 'react'

import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const OtherLayout = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
        <Navbar/>
  
        <main className='my-4'>
          <Outlet />
        </main>
  

      </div>
    );
  };

export default OtherLayout;