
import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate, useParams } from "react-router-dom";
import Input from "../components/Input";
import { CiLock } from "react-icons/ci";
import toast from "react-hot-toast";

const ResetPasswordPage = () => {
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");

	const { resetPassword, error, isLoading, message } = useAuthStore();

	const { token } = useParams();
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (password !== confirmPassword) {
			toast.error("Passwords do not match.");
			return;
		}

		if (
			password.length < 6 ||
			!/[A-Z]/.test(password) ||
			!/[a-z]/.test(password) ||
			!/[0-9]/.test(password) ||
			!/[^A-Za-z0-9]/.test(password)
		) {
			toast.error(
				"Password must contain at least 6 characters, including uppercase and lowercase letters, a number, and a special character."
			);
			return;
		}

		try {
			await resetPassword(token, password);

			toast.success(
				"Password reset successfully. Redirecting to login..."
			);

			setTimeout(() => {
				navigate("/login");
			}, 2000);
		} catch (error) {
			console.error("Reset password error:", error);
			toast.error(error.response?.data?.message || "Error resetting password.");
		}
	};

	return (
		<div className='mx-auto mt-20 w-full max-w-md overflow-hidden bg-gray-800 bg-opacity-50 shadow-xl backdrop-filter backdrop-blur-xl rounded-2xl'>
			<div className='p-8'>
				<h2 className='mb-6 text-3xl font-bold text-[#5eeccc]'>
					Reset Password
				</h2>

				{error && (
					<p className='mb-4 text-sm text-red-500'>
						{error}
					</p>
				)}

				{message && (
					<p className='mb-4 text-sm text-[#5eeccc]'>
						{message}
					</p>
				)}

				<form onSubmit={handleSubmit}>
					<Input
						icon={CiLock}
						type='password'
						placeholder='New Password'
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						autoComplete='new-password'
						minLength={6}
						required
					/>

					<Input
						icon={CiLock}
						type='password'
						placeholder='Confirm New Password'
						value={confirmPassword}
						onChange={(e) => setConfirmPassword(e.target.value)}
						autoComplete='new-password'
						minLength={6}
						required
					/>

					<button
						className='w-full px-4 py-3 font-bold text-black transition duration-200 rounded-lg shadow-lg bg-[#5eeccc] hover:bg-[#1be415] focus:ring-2 focus:ring-[#5eeccc] focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50'
						type='submit'
						disabled={isLoading}
					>
						{isLoading ? "Resetting..." : "Set New Password"}
					</button>
				</form>
			</div>
		</div>
	);
};

export default ResetPasswordPage;
