
import { sendFeedbackEmail } from "../mail/email.js";

export const feedback = async (req, res) => {
    try {
        const { name, email, publishNr, message } = req.body ?? {};

        // Check input types
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof message !== "string" ||
            (publishNr !== undefined && typeof publishNr !== "string")
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid information.",
            });
        }

        // Clean and normalise input
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanPublishNr = publishNr?.trim() || "";
        const cleanMessage = message.trim();

        // Validate required fields
        if (!cleanName || !cleanEmail || !cleanMessage) {
            return res.status(400).json({
                success: false,
                message: "Please complete all required fields.",
            });
        }
        // Prevent line breaks in email header fields
        if (/[\r\n]/.test(cleanName) || /[\r\n]/.test(cleanPublishNr)) {
            return res.status(400).json({
                success: false,
                message: "Please enter valid information.",
            });
        }

        // Validate field lengths
        if (
            cleanName.length > 100 ||
            cleanEmail.length > 254 ||
            cleanPublishNr.length > 50 ||
            cleanMessage.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length.",
            });
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address.",
            });
        }

        // Send feedback email
        await sendFeedbackEmail(
            cleanName,
            cleanEmail,
            cleanPublishNr,
            cleanMessage
        );

        return res.status(200).json({
            success: true,
            message: "Your feedback has been sent successfully.",
        });

    } catch (error) {
        console.error("Feedback controller error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send your feedback. Please try again later.",
        });
    }
};
