import bcryptjs from "bcryptjs";
import { User } from "../models/User.js";
import { randomBytes, randomInt } from "node:crypto";
import { getPublicUser } from "../mail/emailhelper.js";

import {
	sendPasswordResetEmail,
	sendResetSuccessEmail,
	sendVerificationEmail,
	sendWelcomeEmail,
} from "../mail/email.js";

import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";

// REGISTER CONTROLLER METHOD

export const signup = async (req, res) => {
    const { email, password, name } = req.body;

    try {
        // Check required fields first.
        if (!email || !password || !name) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        // Validate password.
        if (
            password.length < 6 ||
            !/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            !/\d/.test(password) ||
            !/[^A-Za-z0-9]/.test(password)
        ) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters, including uppercase and lowercase letters, a number, and a special character.",
            });
        }

        const userAlreadyExists = await User.findOne({ email });

        if (userAlreadyExists) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        const hashedPassword = await bcryptjs.hash(password, 10);
        const verificationToken = randomInt(100000, 1000000).toString();

        const user = new User({
            email,
            password: hashedPassword,
            name,
            verificationToken,
            verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000,
        });

        await user.save();

        // Generate JWT and set authentication cookie.
        generateTokenAndSetCookie(res, user._id);

        // Send verification email.
        sendVerificationEmail(user.email, verificationToken).catch((error) => {
            console.error("Verification email error:", error);
        });

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            user: getPublicUser(user),
        });

    } catch (error) {
        console.error("Error in signup:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create your account. Please try again later.",
        });
    }
};


// VERIFY EMAIL
export const verifyEmail = async (req, res) => {
	const { code } = req.body;
	try {
		const user = await User.findOne({
			verificationToken: code,
			verificationTokenExpiresAt: { $gt: Date.now() },
		});

		if (!user) {
			return res.status(400).json({ success: false, message: "Invalid or expired verification code" });
		}

		user.isVerified = true;
		user.verificationToken = undefined;
		user.verificationTokenExpiresAt = undefined;
		await user.save();

		sendWelcomeEmail(user.email, user.name).catch((error) => {
			console.error("Welcome email error:", error);
		});

		res.status(200).json({
			success: true,
			message: "Email verified successfully",
			user: getPublicUser(user),
		});
	} catch (error) {
		console.log("error in verifyEmail ", error);
		res.status(500).json({ success: false, message: "Server error" });
	}
}


// RESEND VERIFICATION EMAIL
export const resendVerificationEmail = async (req, res) => {
    const { email } = req.body;

    try {
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email address is required",
            });
        }

        const user = await User.findOne({ email });

        // Use a generic response to avoid revealing registered accounts.
        if (!user || user.isVerified) {
            return res.status(200).json({
                success: true,
                message: "If your account requires verification, a new code has been sent.",
            });
        }

        // Generate a new six-digit verification code.
        const verificationToken = randomInt(100000, 1000000).toString();

        user.verificationToken = verificationToken;
        user.verificationTokenExpiresAt = Date.now() + 24 * 60 * 60 * 1000;

        await user.save();

        try {
            await sendVerificationEmail(user.email, verificationToken);
        } catch (emailError) {
            console.error("Resend verification email failed:", emailError);

            user.verificationToken = undefined;
            user.verificationTokenExpiresAt = undefined;
            await user.save();
        }

        return res.status(200).json({
            success: true,
            message: "If your account requires verification, a new code has been sent.",
        });

    } catch (error) {
        console.error("Error in resendVerificationEmail:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to process your request. Please try again later.",
        });
    }
};


// LOGIN CONTROLLER METHOD
export const login = async (req, res) => {
	const { email, password } = req.body;
	try {
		const user = await User.findOne({ email });
		if (!user) {
			return res.status(400).json({ success: false, message: "Invalid credentials" });
		}
		const isPasswordValid = await bcryptjs.compare(password, user.password);
		if (!isPasswordValid) {
			return res.status(400).json({ success: false, message: "Invalid credentials" });
		}

		generateTokenAndSetCookie(res, user._id);

		user.lastLogin = new Date();
		await user.save();

		res.status(200).json({
			success: true,
			message: "Logged in successfully",
			user: getPublicUser(user),
		});
	} catch (error) {
		console.log("Error in login ", error);
		res.status(400).json({ success: false, message: error.message });
	}
};

//  LOGON CONTROLLER METHOD
export const logout = async (req, res) => {
	res.clearCookie("token");
	res.status(200).json({ success: true, message: "Logged out successfully" });
};

//  FORGOT PASSWORD CONTROLLER METHOD

export const forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email address is required",
            });
        }

        const user = await User.findOne({ email });

        // Return the same message whether the account exists or not.
        if (!user) {
            return res.status(200).json({
                success: true,
                message: "If an account exists with this email, a password reset link has been sent.",
            });
        }

        // Generate a secure reset token.
        const resetToken = randomBytes(20).toString("hex");
        const resetTokenExpiresAt = Date.now() + 60 * 60 * 1000; // 1 hour

        user.resetPasswordToken = resetToken;
        user.resetPasswordExpiresAt = resetTokenExpiresAt;

        await user.save();

        // Send password reset email.
        try {
            await sendPasswordResetEmail(
                user.email,
                `${process.env.CLIENT_URL}/reset-password/${resetToken}`
            );
        } catch (emailError) {
            console.error("Password reset email failed:", emailError);

            // Remove the unusable reset token if email delivery fails.
            user.resetPasswordToken = undefined;
            user.resetPasswordExpiresAt = undefined;
            await user.save();
        }

        return res.status(200).json({
            success: true,
            message: "If an account exists with this email, a password reset link has been sent.",
        });

    } catch (error) {
        console.error("Error in forgotPassword:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to process your request. Please try again later.",
        });
    }
};


//  RESET PASSWORD CONTROLLER METHOD

export const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Reset token is required",
            });
        }

        if (
            !password ||
            password.length < 6 ||
            !/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            !/\d/.test(password) ||
            !/[^A-Za-z0-9]/.test(password)
        ) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters, including uppercase and lowercase letters, a number, and a special character.",
            });
        }

        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpiresAt: { $gt: Date.now() },
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired reset token",
            });
        }

        // Update password.
        const hashedPassword = await bcryptjs.hash(password, 10);

        user.password = hashedPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpiresAt = undefined;

        await user.save();

        // Send confirmation email without affecting the password reset.
        sendResetSuccessEmail(user.email).catch((error) => {
            console.error("Password reset confirmation email error:", error);
        });

        return res.status(200).json({
            success: true,
            message: "Password reset successful",
        });

    } catch (error) {
        console.error("Error in resetPassword:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to reset password. Please try again later.",
        });
    }
};


// CHECKAUTH CONTROLLER METHOD

export const checkAuth = async (req, res) => {
    try {
        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        }

        return res.status(200).json({
            success: true,
            user: getPublicUser(user),
        });

    } catch (error) {
        console.error("Error in checkAuth:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
