
import React from "react";

const Input = ({ icon: Icon, rightElement, ...props }) => {
    return (
        <div className="relative mb-4">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Icon className="size-5 text-[#5eeccc]" />
            </div>

            <input
                {...props}
                className={`w-full pl-10 ${rightElement ? "pr-10" : "pr-3"} py-2 bg-gray-800 bg-opacity-50 rounded-lg border border-gray-700 focus:border-green-500 focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400 transition duration-200`}
            />

            {rightElement && (
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    {rightElement}
                </div>
            )}
        </div>
    );
};

export default Input;
