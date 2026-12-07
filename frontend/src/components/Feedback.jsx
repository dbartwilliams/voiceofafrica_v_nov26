
import React, { useState } from "react";
import axios from "axios";

const Feedback = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
        publishNr: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState({
        type: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Clear previous feedback when the visitor edits the form
        setStatus({ type: "", message: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);
        setStatus({ type: "", message: "" });

        try {
            const apiURL = import.meta.env.DEV
                ? "http://localhost:5000/api/feedback"
                : "/api/feedback";

            const response = await axios.post(
                apiURL,
                formData,
                { withCredentials: true }
            );

            setStatus({
                type: "success",
                message: response.data.message || "Your feedback has been sent successfully.",
            });

            setFormData({
                name: "",
                email: "",
                message: "",
                publishNr: "",
            });

        } catch (error) {
            console.error("Feedback submission error:", error);

            setStatus({
                type: "error",
                message:
                    error.response?.data?.message ||
                    "Sorry, we couldn't send your feedback. Please try again later.",
            });

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="mx-auto max-w-3xl backdrop-blur-lg bg-linear-to-br from-gray-900/20 to-gray-800/20 rounded-md shadow-xl p-6 sm:p-8 md:p-12 relative mt-20">

            <div className="mt-5">
                <div className="py-8 px-4 mx-auto border border-gray-700 rounded">

                    <p className="mb-8 lg:mb-4 font-light text-white text-xl text-center uppercase">
                        VoiceofAfrica Feedback form
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-3"
                    >

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            maxLength={100}
                            autoComplete="name"
                            className="shadow-sm bg-gray-700 border border-gray-800 text-white text-lg rounded block w-full p-2.5 placeholder-gray-400"
                            placeholder="Your name"
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            maxLength={254}
                            autoComplete="email"
                            className="shadow-sm bg-gray-700 border border-gray-800 text-white text-lg rounded block w-full p-2.5 placeholder-gray-400"
                            placeholder="Your email"
                            required
                        />

                        <input
                            type="text"
                            name="publishNr"
                            value={formData.publishNr}
                            onChange={handleChange}
                            maxLength={50}
                            className="shadow-sm bg-gray-700 border border-gray-800 text-white text-lg rounded block w-full p-2.5 outline-0 placeholder-gray-400"
                            placeholder="Blog Publish Nr (Optional)"
                        />

                        <div className="sm:col-span-2">
                            <textarea
                                id="message"
                                name="message"
                                rows="6"
                                value={formData.message}
                                onChange={handleChange}
                                maxLength={5000}
                                className="block p-2.5 w-full text-lg text-white rounded resize-none bg-gray-700 placeholder-gray-400"
                                placeholder="Leave feedback for the writer..."
                                required
                            />
                        </div>

                        {status.message && (
                            <p
                                role={status.type === "error" ? "alert" : "status"}
                                className={`text-sm ${
                                    status.type === "success"
                                        ? "text-green-500"
                                        : "text-red-500"
                                }`}
                            >
                                {status.message}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="py-2 px-3 text-sm text-center rounded sm:w-fit buttoncol disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? "Sending..." : "Send feedback"}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
};
export default Feedback;