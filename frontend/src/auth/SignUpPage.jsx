import React from "react";
import { RiLoader2Fill } from "react-icons/ri";
import Input from "../components/Input";
import { CiMail } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";
import { CiLock } from "react-icons/ci";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PasswordStrengthMeter from "../util/PasswordStrengthMeter.jsx";
import { useAuthStore } from "../store/authStore.js";

const SignUpPage = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();

	const { signup, error, isLoading } = useAuthStore();

	const handleSignUp = async (e) => {
		e.preventDefault();

		try {
			await signup(email, password, name);
			navigate("/verify-email");
		} catch (error) {
			console.log(error);
		}
	};
	return (
        <div className='max-w-md mx-auto flex flex-col items-center mt-10 justify-center bg-gray-900 '>
				<Link to="/">
					<h2 className="text-lg  textcol md:text-2xl md:text-center md:leading-normal py-2 text-[#5eeccc] ">
						The | New African Generation
					</h2>
				</Link>
       
        
            <div className='max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded shadow-xl 
			overflow-hidden'>
			<div className='p-8'>
				<h2 className='text-2xl mb-6 text-center text-[#5eeccc]  bg-clip-text'>
					Create Account
				</h2>

				<form onSubmit={handleSignUp}>
					<Input
						icon={FaRegUser}
						type='text'
						placeholder='Full Name'
						value={name}
						onChange={(e) => setName(e.target.value)}
						autocomplete="name"
					/>
					<Input
						icon={CiMail}
						type='email'
						placeholder='Email Address'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						autocomplete="email"
					/>
					<Input
						icon={CiLock }
						type='password'
						placeholder='Password'
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						autocomplete="new-password"
					/>
					{error && <p className='text-red-500 font-semibold mt-2'>{error}</p>}
					<PasswordStrengthMeter password={password} />

					<button
						className='mt-5 w-full py-3 px-4 buttoncol font-bold rounded shadow-lg
						focus:outline-none focus:ring-2  focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 cursor-pointer'
						// whileHover={{ scale: 1.02 }}
						// whileTap={{ scale: 0.98 }}
						type='submit'
						disabled={isLoading}
					>
						{isLoading ? <RiLoader2Fill className=' animate-spin mx-auto' size={24} /> : "Sign Up"}
					</button>
				</form>
			</div>
			<div className='px-8 py-4 bg-gray-900 bg-opacity-50 flex justify-center'>
				<p className='text-sm text-gray-400'>
					Already have an account?{" "}
					<Link to={"/login"} className='text-[#5eeccc] hover:underline'>
						Login
					</Link>
				</p>
			</div>
		    </div>

        </div>
	);
};
export default SignUpPage;