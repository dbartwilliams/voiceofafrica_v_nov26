import React from "react";
import { RiLoader2Fill } from "react-icons/ri";
import { useState } from "react";
import { CiMail } from "react-icons/ci";
import { CiLock } from "react-icons/ci";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/Input";
import { useAuthStore } from "../store/authStore";


const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();
	const { login, isLoading, error } = useAuthStore();

	const handleLogin = async (e) => {
		e.preventDefault();
		try {
		  await login(email, password);
		  navigate("/"); 
		} catch {
		  // error is already in store, just stay on page
		}
	  };


	    return (
		  <div className='max-w-3xl mx-auto flex items-center mt-40 justify-center border border-gray-700 rounded-xl'>
			   {/* left */}
			   <div className='flex-1 h-full w-full'>
				<Link to='/' className='font-bold text-4xl'>
	  
					{/* Logo */}
				  <div className='flex items-center space-x-2 group cursor-pointer'>
					  <div className=''>
						  <img src="/verified.png" att="logo" 
						  className='w-6 h-6 sm:w-8 sm:h-8 rounded-full' 
						  />
					  </div>
	  
					  <span className='text-lg sm:text-xl md:text-2xl font-bold'>
						  <Link to="/" className='text-xl font-bold'>
						  <span className='text-yellow-500 text-2xl'>VOICE</span>
						  <span className='text-yellow-700 text-2xl'>Of</span>
						  <span className='text-yellow-500 text-2xl'>AFRICA</span>
						  </Link>
					  </span>
	  
					  {/* Slogan */}
					  {/* <h2 className="text-lg textcol md:text-2xl md:text-center md:leading-normal py-2 text-[#5eeccc] ">
					  The | New African Generation
				  </h2> */}
				  </div>
				</Link>
			  </div>
			  
			   {/* right */}
			  <div className='flex-1 w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded shadow-xl overflow-hidden'>
				  <div className='p-8'>
					  <h2 className='text-2xl mb-6 text-center text-[#5eeccc] bg-clip-text'>
						  Welcome Back
					  </h2>
	  
					  <form onSubmit={handleLogin}>
						  <Input
							  icon={CiMail}
							  type='email'
							  placeholder='Email Address'
							  value={email}
							  onChange={(e) => setEmail(e.target.value)}
							  autocomplete="email"
						  />
	  
						  <Input
							  icon={CiLock}
							  type='password'
							  placeholder='Password'
							  value={password}
							  onChange={(e) => setPassword(e.target.value)}
							  autocomplete="new-password"
						  />
	  
						  <div className='flex items-center'>
							  <Link to='/forgot-password' className='text-sm text-[#5eeccc] hover:underline'>
								  Forgot password?
							  </Link>
						  </div>
						  {error && <p className='text-red-500 font-semibold mb-1'>{error}</p>}
	  
						  <button
							  whileHover={{ scale: 1.02 }}
							  whileTap={{ scale: 0.98 }}
							  className='mt-3 w-full py-3 px-4 buttoncol font-bold rounded shadow-lg
							  focus:outline-none focus:ring-2  focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 cursor-pointer'
							  type='submit'
							  disabled={isLoading}
						  >
							  {isLoading ? < RiLoader2Fill className='w-6 h-6 animate-spin  mx-auto' /> : "Login"}
						  </button>
					  </form>
				  </div>
				  <div className='px-8 py-4 bg-gray-950 bg-opacity-50 flex justify-center'>
					  <p className='text-sm text-gray-400'>
						  Don't have an account?{" "}
						  <Link to='/signup' className='text-[#5eeccc] hover:underline'>
							  Sign up
						  </Link>
					  </p>
				  </div>
			  </div>
	  
	  
	  
	  
		  </div>
		  );
	  };
	  export default LoginPage;