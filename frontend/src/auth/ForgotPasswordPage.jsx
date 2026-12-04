
import React, { useState } from "react";
import { useAuthStore } from "../store/authStore";
import Input from "../components/Input";
import { CiMail } from "react-icons/ci";
import { RiLoader2Fill } from "react-icons/ri";
import { IoArrowBackOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

const ForgotPasswordPage = () => {
        const [email, setEmail] = useState("");
        const [isSubmitted, setIsSubmitted] = useState(false);

        const { isLoading, error, forgotPassword } = useAuthStore();

        const handleSubmit = async (e) => {
                e.preventDefault();

                try {
                        await forgotPassword(email);
                        setIsSubmitted(true);
                } catch (error) {
                        console.error("Forgot password error:", error);
                }
        };

        return (
                <div className='mx-auto w-full mt-20 max-w-md overflow-hidden bg-gray-800 bg-opacity-50 shadow-xl backdrop-filter backdrop-blur-xl rounded-2xl'>
                        <div className='p-8'>
                                <h2 className='mb-6 text-2xl font-Semi-bold text-[#5eeccc]'>
                                        Forgot Password
                                </h2>

                                {!isSubmitted ? (
                                        <form onSubmit={handleSubmit}>
                                                <p className='mb-6 text-gray-300 text-lg'>
                                                        Enter your registered email address to receive a password reset link.
                                                </p>

                                                {error && (
                                                        <p className="mb-4 text-sm font-semibold text-red-500">
                                                                {error}
                                                        </p>
                                                )}

                                                <Input
                                                        icon={CiMail}
                                                        type='email'
                                                        placeholder='Email Address'
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        autoComplete="email"
                                                        required
                                                />

                                                <button
                                                        className='w-full px-4 py-3 font-bold text-black transition duration-200 rounded-lg shadow-lg bg-[#5eeccc] hover:bg-[#1be415] focus:outline-none focus:ring-2 focus:ring-[#1be415] focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50'
                                                        type='submit'
                                                        disabled={isLoading}
                                                >
                                                        {isLoading ? (
                                                                <RiLoader2Fill className='mx-auto size-6 animate-spin' />
                                                        ) : (
                                                                "Send Reset Link"
                                                        )}
                                                </button>
                                        </form>
                                ) : (
                                        <div className='text-center'>
                                                <div className='flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-green-500 rounded-full'>
                                                        <CiMail className='w-8 h-8 text-white' />
                                                </div>

                                                <p className='mb-6 text-gray-300'>
                                                        If an account exists for {email}, you will receive a password reset link shortly.
                                                </p>
                                        </div>
                                )}
                        </div>

                        <div className='flex justify-center px-8 py-4 bg-gray-900 bg-opacity-50'>
                                <Link
                                        to="/login"
                                        className='flex items-center text-sm text-[#5eeccc] hover:underline'
                                >
                                        <IoArrowBackOutline className='w-4 h-4 mr-2' />
                                        Back to Login
                                </Link>
                        </div>
                </div>
        );
};
export default ForgotPasswordPage;