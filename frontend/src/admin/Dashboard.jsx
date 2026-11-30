import React, { useRef, useState } from 'react';
import AvatarPlaceholder from "../assets/user_avatar2.png";
import { FaTwitter } from "react-icons/fa";
import { BsLinkedin } from "react-icons/bs";
import { FaFacebookF } from "react-icons/fa";

const Dashboard = () => {
  const fileInput = useRef(null);
  const [avatarSrc, setAvatarSrc] = useState(AvatarPlaceholder);

  const handlePick = (e) => {
    const file = e.target.files?.[0];
    if (file) setAvatarSrc(URL.createObjectURL(file));
  };

  return (

    //  <div class="flex gap-3 md:flex-col">
    <div class="flex flex-col gap-3 md:flex-row">

    <div className="w-80 px-6 py-6 text-center justify-center rounded-lg lg:mt-0 xl:px-10 flex border border-gray-700">
      <div className="space-y-4 xl:space-y-6">
        {/* Avatar acting as the label */}
        <label
          htmlFor="imgFile"
          className="mx-auto block rounded-full h-36 w-36 overflow-hidden cursor-pointer hover:opacity-90 transition"
        >
          <img
            className="h-full w-full object-cover"
            src={avatarSrc}
            alt="author avatar"
          />
        </label>

        {/* Hidden file input */}
        <input
          id="imgFile"
          ref={fileInput}
          type="file"
          accept="image/*"
          onChange={handlePick}
          className="hidden"
        />

        <div className="space-y-2">
          <div className="flex justify-center items-center flex-col space-y-1 text-lg font-medium leading-6">
            <h3 className="text-white">John Doe</h3>
            <p className="text-indigo-300">Web Developer</p>
            <div className="flex justify-center mt-5 space-x-5">
              <FaTwitter className="text-gray-400 rounded-full inline-block w-6 h-6" />
              <BsLinkedin className="text-gray-400 rounded-full inline-block w-6 h-6" />
              <FaFacebookF className="text-gray-400 rounded-full inline-block w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className='w-80 text-2xl rounded-lg px-6 py-3 border border-gray-700'>
    <h2 class="mt-2 text-lg tracking-tight text-gray-400">Change Password</h2>
    <form action="#" method="POST" class="space-y-6">
      <div>
     
        <div class="mt-2">
          <input id="password" type="password" name="currentpassword" required autocomplete="password" placeholder='Current Password'
          class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>
      <div>

        <div class="mt-2">
          <input id="password" type="password" name="newpassword" required autocomplete="password" placeholder='New Password'
          class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>
      <div>

        <div class="mt-2">
          <input id="password" type="password" name="renewpassword" required autocomplete="password" placeholder='Re-Type New password'
          class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>


      <div>
        <button type="submit" class="flex w-full justify-center rounded-md  px-3 py-1.5 mb-2 text-sm/6 font-semibold buttoncol focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Update Password</button>
      </div>
    </form>

    </div>

    </div>
  );
};

export default Dashboard;


