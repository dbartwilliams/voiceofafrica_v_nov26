
import { createTransporter } from "./mail.config.js";
import {
    VERIFICATION_EMAIL_TEMPLATE,
    PASSWORD_RESET_REQUEST_TEMPLATE,
    PASSWORD_RESET_SUCCESS_TEMPLATE,
} from "./emailTemplates.js";

const sender = {
    address: "support@voiceofafrica.co.uk",
    name: "Voice of Africa",
};

// VERIFY EMAIL
export const sendVerificationEmail = async (email, verificationToken) => {
    const transporter = createTransporter();

    const htmlContent = VERIFICATION_EMAIL_TEMPLATE.replace(
        "{verificationCode}",
        verificationToken
    );

    try {
        const info = await transporter.sendMail({
            from: sender,
            to: email,
            subject: "Verify Your Email",
            html: htmlContent,
        });

        console.log("Verification email sent:", info.messageId);
        return info;
    } catch (error) {
        console.error("Error sending verification email:", error);
        throw new Error(`Verification email failed: ${error.message}`);
    }
};

// WELCOME EMAIL
export const sendWelcomeEmail = async (email, name) => {
    const transporter = createTransporter();

    const htmlContent = `
        <h1>Welcome, ${name}!</h1>
        <p>We're delighted to welcome you to <strong>Voice of Africa</strong>.</p>
        <p>Your account with <em>${email}</em> has been successfully verified.</p>
        <p>Thank you for joining us.</p>
        <p>Voice of Africa</p>
    `;

    try {
        const info = await transporter.sendMail({
            from: sender,
            to: email,
            subject: "Welcome to Voice of Africa!",
            html: htmlContent,
        });

        console.log("Welcome email sent:", info.messageId);
        return info;
    } catch (error) {
        console.error("Error sending welcome email:", error);
        throw new Error(`Welcome email failed: ${error.message}`);
    }
};

// PASSWORD RESET EMAIL
export const sendPasswordResetEmail = async (email, resetURL) => {
    const transporter = createTransporter();

    const htmlContent = PASSWORD_RESET_REQUEST_TEMPLATE.replace(
        "{resetURL}",
        resetURL
    );

    try {
        const info = await transporter.sendMail({
            from: sender,
            to: email,
            subject: "Reset Your Password",
            html: htmlContent,
        });

        console.log("Password reset email sent:", info.messageId);
        return info;
    } catch (error) {
        console.error("Error sending password reset email:", error);
        throw new Error(`Password reset email failed: ${error.message}`);
    }
};

// PASSWORD RESET SUCCESS EMAIL
export const sendResetSuccessEmail = async (email) => {
    const transporter = createTransporter();

    try {
        const info = await transporter.sendMail({
            from: sender,
            to: email,
            subject: "Password Reset Successful",
            html: PASSWORD_RESET_SUCCESS_TEMPLATE,
        });

        console.log("Password reset success email sent:", info.messageId);
        return info;
    } catch (error) {
        console.error("Error sending password reset success email:", error);
        throw new Error(`Password reset success email failed: ${error.message}`);
    }
};



// FEEDBACK EMAIL
export const sendFeedbackEmail = async (name, email, publishNr, message) => {
    const transporter = createTransporter();

    // Escape user input before inserting it into HTML
    const escapeHtml = (value) =>
        String(value).replace(/[&<>"']/g, (char) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        })[char]);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePublishNr = escapeHtml(publishNr);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    // Use a different subject for general enquiries
    const subject = publishNr
        ? `Blog Feedback - Publication ${publishNr}`
        : "Voice of Africa - General Enquiry";

    try {
        const info = await transporter.sendMail({
            from: sender,
            to: "support@voiceofafrica.co.uk",
            replyTo: {
                name: name,
                address: email,
            },
            subject,
            html: `
                <h2>New Voice of Africa Feedback</h2>
                <p><strong>Visitor:</strong> ${safeName}</p>
                <p><strong>Email:</strong> ${safeEmail}</p>

                ${publishNr ? `
                    <p><strong>Publication Number:</strong> ${safePublishNr}</p>
                ` : `
                    <p><strong>Type:</strong> General Enquiry</p>
                `}

                <hr />
                <h3>Feedback Message</h3>
                <p>${safeMessage}</p>
                <hr />
                <p>Voice of Africa Feedback Form</p>
            `,
        });

        console.log("Feedback email sent:", info.messageId);
        return info;

    } catch (error) {
        console.error("Error sending feedback email:", error);
        throw new Error(`Feedback email failed: ${error.message}`);
    }
};
