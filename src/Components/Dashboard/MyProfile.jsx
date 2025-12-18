import React, { useState } from "react";
import Settings from "../Settings";

const MyProfile = ({ onProfileUpdate }) => {
  const [profile, setProfile] = useState(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || {};
    return {
      name: storedUser.name || "User",
      email: storedUser.email || "user@example.com",
      phone: storedUser.phone || "",
      address: storedUser.address || "",
      password: "********",
    };
  });
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };
  const handleSave = () => {
    setIsEditing(false);
    localStorage.setItem("user", JSON.stringify(profile)); // persist data
    if (onProfileUpdate) onProfileUpdate(profile);
    alert("Profile updated successfully ✅");
  };
  const handleChangePassword = () => {
    if (newPassword.trim().length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }
    setProfile({ ...profile, password: "********" });
    setNewPassword("");
    setShowPasswordModal(false);
    alert("Password updated successfully 🔒");
  };

  return (
    <div className="relative">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-semibold text-emerald-700 mb-1">
          My Profile
        </h1>
        <Settings />
      </div>
      <hr className="shadow-xl text-emerald-500 border-1 mb-6" />

      {/* Profile Card */}
      <div className="max-w-2xl mx-auto bg-white shadow-md rounded-2xl p-6 border border-emerald-300">
        {/* Profile Info */}
        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-semibold">Name</label>
            <input type="text" name="name" value={profile.name} onChange={handleChange} disabled={!isEditing} className={`w-full mt-1 p-2 border rounded-md ${isEditing ? "border-emerald-400" : "bg-gray-100"}`}/>
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-semibold">Email</label>
            <input type="email" name="email" value={profile.email} disabled className="w-full mt-1 p-2 border rounded-md bg-gray-100 cursor-not-allowed"/>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 font-semibold">Contact</label>
            <input type="text" name="phone" value={profile.phone} onChange={handleChange} disabled={!isEditing} className={`w-full mt-1 p-2 border rounded-md ${isEditing ? "border-emerald-400" : "bg-gray-100"}`}/>
          </div>

          {/* Address */}
          <div>
            <label className="block text-gray-700 font-semibold">Address</label>
            <textarea name="address" value={profile.address} onChange={handleChange} disabled={!isEditing}className={`w-full mt-1 p-2 border rounded-md ${isEditing ? "border-emerald-400" : "bg-gray-100"}`}/>
          </div>

          {/* Password */}
          <div className="flex justify-between items-center">
            <button onClick={() => setShowPasswordModal(true)} className="text-emerald-600 hover:underline cursor-pointer">Change Password</button>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-6">
            {!isEditing ? (
              <button onClick={() => setIsEditing(true)} className="bg-emerald-500 text-white px-5 py-2 rounded-md hover:bg-emerald-600">Edit</button>
            ) : (
              <>
                <button onClick={handleSave} className="bg-emerald-500 text-white px-5 py-2 rounded-md hover:bg-emerald-600">Save</button>
                <button onClick={() => setIsEditing(false)} className="bg-gray-400 text-white px-5 py-2 rounded-md hover:bg-gray-500">Cancel</button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96">
            <h2 className="text-xl font-semibold text-emerald-700 mb-4">Change Password</h2>
            <input type="password" placeholder="Enter new password"value={newPassword}onChange={(e) => setNewPassword(e.target.value)} className="w-full p-2 border rounded-md mb-4 border-emerald-400"/>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowPasswordModal(false)} className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500">Cancel</button>
              <button onClick={handleChangePassword} className="bg-emerald-500 text-white px-4 py-2 rounded-md hover:bg-emerald-600">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default MyProfile;