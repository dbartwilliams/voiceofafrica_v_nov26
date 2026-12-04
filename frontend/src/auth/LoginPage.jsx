import React from "react";
import { RiLoader2Fill } from "react-icons/ri";
import { useState } from "react";
import { CiMail } from "react-icons/ci";
import { CiLock } from "react-icons/ci";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/Input";
import { useAuthStore } from "../store/authStore";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";


const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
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
		<div className='max-w-4xl mx-auto flex mt-20 lg:mt-40 justify-center overflow-hidden lg:border border-gray-800'>
			 
			{/* Left Section - Centered Logo & Slogan */}
			<div className='hidden md:flex flex-1 flex-col justify-center items-center p-8 bg-gray-900 bg-opacity-30'>
				
				{/* Logo */}
				<Link to='/' className='flex items-center space-x-2 group cursor-pointer mb-2'>
					<img 
						src="/verified.png" 
						alt="logo" 
						className='w-8 h-8 sm:w-10 sm:h-10 rounded-full transition-transform group-hover:scale-110' 
					/>
					<div className='text-2xl sm:text-3xl font-bold'>
						<span className='text-yellow-500'>VOICE</span>
						<span className='text-yellow-700'>Of</span>
						<span className='text-yellow-500'>AFRICA</span>
					</div>
				</Link>
	
				{/* Slogan - Now centered under logo */}
				<h2 className="text-xl md:text-2xl text-center text-[#5eeccc] leading-relaxed font-medium border-b pb-4">
					The | New African Generation
				</h2>
	
			</div>
			
			{/* Right Section - Login Form */}
			<div className='flex-1 w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl shadow-xl mx-6'>
				<div className='p-8'>
					<h2 className='text-2xl mb-6 text-center text-[#5eeccc] bg-clip-text font-bold'>
						Welcome Back
					</h2>
	
					<form onSubmit={handleLogin}>
						<Input
							icon={CiMail}
							type='email'
							placeholder='Email Address'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							autoComplete="email"
						/>
	
						<Input
							icon={CiLock}
							type={showPassword ? "text" : "password"}
							placeholder="Password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							autoComplete="current-password"
							rightElement={
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="text-gray-400 hover:text-[#5eeccc] focus:outline-none"
									aria-label={showPassword ? "Hide password" : "Show password"}
								>
									{showPassword ? (
										<IoEyeOffOutline className="size-5" />
									) : (
										<IoEyeOutline className="size-5" />
									)}
								</button>
							}
						/>
	
						<div className='flex items-center justify-end mb-4'>
							<Link to='/forgot-password' className='text-sm text-[#5eeccc] hover:underline transition-colors'>
								Forgot password?
							</Link>
						</div>
						
						{error && <p className='text-red-500 font-semibold mb-4 text-center'>{error}</p>}
	
						<button
							className='w-full py-3 px-4 buttoncol font-bold rounded shadow-lg
							focus:outline-none focus:ring-2 focus:ring-[#5eeccc] focus:ring-offset-2 
							focus:ring-offset-gray-900 transition-all duration-200 cursor-pointer
							transform hover:scale-[1.02] active:scale-[0.98]'
							type='submit'
							disabled={isLoading}
						>
							{isLoading ? <RiLoader2Fill className='w-6 h-6 animate-spin mx-auto' /> : "Login"}
						</button>
					</form>
				</div>
				
				<div className='px-8 py-4 bg-gray-950 bg-opacity-50 flex justify-center border-t border-gray-700'>
					<p className='text-sm text-gray-400'>
						Don't have an account?{" "}
						<Link to='/signup' className='text-[#5eeccc] hover:underline font-medium transition-colors'>
							Sign up
						</Link>
					</p>
				</div>
			</div>
	
		</div>
	);
};
export default LoginPage;