import React from 'react'
import { Link } from 'react-router-dom';
import { CiFacebook } from "react-icons/ci";
import { TiSocialTwitterCircular } from "react-icons/ti";
import { FaThreads } from "react-icons/fa6";
import { CiYoutube } from "react-icons/ci";
import { SiGnusocial } from "react-icons/si";

const Footer = () => {
  return (
    <footer>
    <div className="bg-gray-800 py-4 text-gray-400">
      <div className="container px-4 mx-auto">
        <div className="-mx-4 flex flex-wrap justify-between">
          <div className="my-4 w-full xl:w-1/5">
            <a href="/" className="block w-56 mb-2">
            <div className='flex items-center space-x-1 group cursor-pointer'>
              <div className=''>
                <img src="/verified.png" att="logo" 
                className='w-6 h-6 sm:w-8 sm:h-8 rounded-full' 
                />
              </div>

              <span className='text-lg sm:text-xl md:text-2xl font-bold'>
              <Link to="/" className='text-xl font-bold'>
                <span className='text-yellow-500'>VOICE</span>
                <span className='text-yellow-700'>Of</span>
                <span className='text-yellow-500'>AFRICA</span>
              </Link>
              </span>
            </div>

            </a>
            <p className="text-justify text-sm">
            They say we are all sinners, but sinned against what? They say Jesus is coming to save us, but that we must believe in him. "The HIM is the strange one." Who came up with this?
            If you do not believe that race and religion are tools designed to influence and control your mind, then perhaps you are misunderstanding what is actually taking place. You need to pay attention.
            </p>
          </div>

          <div className="px-4 my-4 w-full sm:w-auto">
            <div>
              <h2 className="inline-block text-2xl pb-4 mb-4 border-b-4 border-[#5eeccc]">VOA</h2>
            </div>
            <ul className="leading-8">
              <li><a href="/" className="hover:text-blue-400 text-sm">Blog</a></li>
              {/* <li><a href="/termsconditions" className="hover:text-blue-400 text-sm">Terms &amp; Conditions</a></li> */}
              <li><a href="/legaldownloads" className="hover:text-blue-400 text-sm">Legal Documents</a></li>
              <li><a href="/feedback" className="hover:text-blue-400 text-sm">Feedback</a></li>
            </ul>
          </div>
          <div className="px-4 my-4 w-full sm:w-auto">
            <div>
              <h2 className="inline-block text-2xl pb-4 mb-4 border-b-4 border-[#5eeccc]">Developers tookit</h2>
            </div>
            <ul className="leading-8">
              <li><a href="https://expressjs.com/" className="hover:text-blue-400 text-sm">Express and Mongodb</a></li>
              <li><a href="https://tanstack.com/" className="hover:text-blue-400 text-sm">Tanstack Query and zustand</a></li>
              <li><a href="https://react.dev/" className="hover:text-blue-400 text-sm">React and Tailwind?</a></li>
              <li><a href="https://axios-http.com/docs/intro" className="hover:text-blue-400 text-sm">Nodejs and Axios</a></li>
            </ul>
          </div>
          <div className="px-4 my-4 w-full sm:w-auto xl:w-1/5">
            <div>
              <h2 className="inline-block text-2xl pb-4 mb-4 border-b-4 border-[#5eeccc]">Connect With VOA</h2>
            </div>
            <a href="https://www.facebook.com/" className="inline-flex items-center justify-center h-8 w-8 border border-gray-100 rounded-full mr-1 hover:text-blue-400 hover:border-blue-400">
            <CiFacebook />
            </a>
            <a href="https://x.com/" className="inline-flex items-center justify-center h-8 w-8 border border-gray-100 rounded-full mr-1 hover:text-blue-400 hover:border-blue-400">
            <TiSocialTwitterCircular />
            </a>
            <a href="https://www.threads.com/" className="inline-flex items-center justify-center h-8 w-8 border border-gray-100 rounded-full mr-1 hover:text-blue-400 hover:border-blue-400">
            <FaThreads />
            </a>
            <a href="https://www.kimi.com/" className="inline-flex items-center justify-center h-8 w-8 border border-gray-100 rounded-full mr-1 hover:text-blue-400 hover:border-blue-400">
            <SiGnusocial />
            </a>
            <a href="https://www.youtube.com/" className="inline-flex items-center justify-center h-8 w-8 border border-gray-100 rounded-full hover:text-blue-400 hover:border-blue-400">
            <CiYoutube />
            </a>
          </div>
        </div>
      </div>
    </div>
    <div className="bg-slate-700 py-4 text-gray-300">
      <div className="container mx-auto px-4">
        <div className="-mx-4 flex flex-wrap justify-between">
          <div className="px-4 w-full text-center sm:w-auto sm:text-left">
            Copyright © 2026 VOA. All Rights Reserved.
            {/* <script>new Date().getFullYear() > 2020 && document.write("- " + new Date().getFullYear())</script>- 2027 */}
            
          </div>
          <div className="px-4 w-full text-center sm:w-auto sm:text-left">
            Developed by DBW for VOICE OF AFRICA ✨
          </div>
        </div>
      </div>
    </div>
  </footer>
  )
}

export default Footer;