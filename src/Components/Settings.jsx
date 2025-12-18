import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IoMdSettings } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";

const Settings = () => {
    const navigate = useNavigate();
    const [showSettings, setShowSettings] = useState(false);
    const popupRef = useRef(null);

    // ✅ Logout function
    const handleLogout = () => {
        // Remove stored user info (token, email, etc.)
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    
        // Redirect to login page
        navigate("/login");
    };
    
    // Close popup if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (popupRef.current && !popupRef.current.contains(event.target)) {
                setShowSettings(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
      
    return (
        <div className="relative" ref={popupRef}>
            <button onClick={() => setShowSettings(!showSettings)} className="text-emerald-600 text-3xl hover:text-emerald-800 transition"><IoMdSettings /></button>
        
            {/* Popup Menu */}
            {showSettings && (
                <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-xl border-2 border-emerald-400 py-2 z-10 font-semibold">
                    <button onClick={() => {navigate("/dashboard/my-profile"); setShowSettings(false);}} className="flex items-center gap-2 w-full text-left cursor-pointer px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition">
                        <FaUserCircle className="text-emerald-600 text-lg" />
                        My Profile
                    </button>
                    <hr />
                    <button onClick={handleLogout} className="flex items-center gap-2 w-full text-left cursor-pointer px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 transition">
                        <FiLogOut className="text-red-500 text-lg" />
                        Logout
                    </button>
                </div>
            )}
        </div>
    )
}

export default Settings