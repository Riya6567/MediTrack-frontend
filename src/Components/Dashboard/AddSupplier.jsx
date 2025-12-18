import { useState } from "react";
import axios from "axios";
import Settings from "../Settings";
const AddSupplier = () => {
  const [formData, setFormData] = useState({
    supplierName: "",
    supplierEmail: "",
    supplierContactNumberNumber: "",
    supplierAddress: "",
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "supplierContactNumber") {
      const digits = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: digits }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setMessage("");
  };
  const validateForm = () => {
    const { supplierName, supplierEmail, supplierContactNumber, supplierAddress } = formData;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const contactRegex = /^[0-9]{10}$/;
    if (!supplierName.trim()) return "Supplier name is required.";
    if (!emailRegex.test(supplierEmail)) return "Enter a valid email address.";
    if (!contactRegex.test(supplierContactNumber)) return "Contact number must be 10 digits.";
    if (!supplierAddress.trim()) return "Address is required.";
    return null;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      setMessage(error);
      setIsError(true);
      return;
    }
    try {
      setLoading(true);
      // replace the URL with your actual backend endpoint
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/suppliers`, formData, {
        headers: { "Content-Type": "application/json" },
      });
      setMessage("✅ Supplier added successfully!");
      setIsError(false);
      setFormData({
        supplierName: "",
        supplierEmail: "",
        supplierContactNumber: "",
        supplierAddress: "",
      });
    } catch (err) {
      // show server error if available — helps debugging
      console.error("Add supplier error:", err);
      const serverMsg = err.response?.data?.message || err.response?.data || err.message;
      setMessage(`❌ Failed to add supplier. ${serverMsg}`);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Add Supplier </h1>
            <p className="text-gray-700 text-xl">Add New Supplier</p>
          </div>
          <div><Settings/></div>
        </div>
      </div>
      <hr className="shadow-xl text-emerald-500 border-1" />
      <div>
        <form className="bg-white p-6 mt-10 w-full rounded-lg shadow border border-emerald-200" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-3">
              <span className="text-gray-700 font-medium">Supplier Name:</span>
              <input type="text" name="supplierName" value={formData.supplierName} onChange={handleChange} placeholder="Enter Supplier Name" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400"/>
            </label>
            <label className="block mb-3">
              <span className="text-gray-700 font-medium">Supplier Email:</span>
              <input type="email" name="supplierEmail" value={formData.supplierEmail} onChange={handleChange} placeholder="Enter Supplier Email" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400"/>
            </label>
            <label className="block mb-3">
              <span className="text-gray-700 font-medium">Supplier Contact:</span>
              <input type="text"  name="supplierContactNumber" value={formData.supplierContactNumber} onChange={handleChange} placeholder="Enter 10 digit contact" inputMode="numeric" maxLength={10} className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400"/>
            </label>
            <label className="block mb-3">
              <span className="text-gray-700 font-medium">Supplier's Address:</span>
              <textarea rows={2} name="supplierAddress" value={formData.supplierAddress} onChange={handleChange} placeholder="Supplier's Address" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400"/>
            </label>
          </div>
          {message && (
            <p className={`text-center font-semibold ${isError ? "text-red-500" : "text-green-600"}`}>{message} </p>
          )}
          <div className="flex justify-center pt-2">
            <button type="submit" disabled={loading} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg shadow-md transition duration-200 disabled:opacity-60">{loading ? "Adding..." : "Add Supplier"}</button>
          </div>
        </form>
      </div>
    </>
  );
};
export default AddSupplier;