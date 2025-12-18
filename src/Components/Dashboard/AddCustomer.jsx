import { useState } from 'react'
import Settings from '../Settings'
const AddCustomer = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    customerContactNumber: "",
    customerAddress: "",
    doctorName: "",
    doctorAddress: ""
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); 
    setIsError(false);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/customers/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        setIsError(true); 
        setMessage(data.message || "Failed to add Customer data.");
        return;
      }
      setIsError(false); 
      setMessage("✅ Customer added successfully!");
      setFormData({ customerName: "", customerContactNumber: "", customerAddress: "", doctorName: "", doctorAddress: "" });
    } catch (error) {
      console.error(error);
      setIsError(true);
      setMessage("Server error. Please try again.");
    }
  };
  return (
    <>
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Add Customer </h1>
            <p className="text-gray-700 text-xl">Add New Customer</p>
          </div> 
          <div><Settings/></div>     
        </div>
      </div>      
      <hr className="shadow-xl text-emerald-500 border-1" />
      <div>
        <form className="bg-white p-6 mt-10 w-full rounded-lg shadow border border-emerald-200" onSubmit={handleSubmit}>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Customer Name:</span>
            <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} placeholder="Name" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" /> 
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Contact Number:</span>
            <input type="number" name="customerContactNumber" value={formData.customerContactNumber} pattern="[0-9]*" onChange={handleChange} placeholder="Contact Number" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" />
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Address:</span>
            <textarea rows={2} name="customerAddress" value={formData.customerAddress} onChange={handleChange} placeholder="Address" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" />
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Doctor's Name:</span>
            <input type="text" name="doctorName" value={formData.doctorName} onChange={handleChange} placeholder="Doctor's Name" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" />
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Doctor's Address:</span>
            <textarea rows={2} name="doctorAddress" value={formData.doctorAddress} onChange={handleChange} placeholder="Doctor's Address" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" />
          </label>
          <div className='flex justify-center'>
            <button type="submit" className="mt-3 w-[20%] bg-emerald-500 hover:bg-emerald-600 text-white px-4 item-center py-2 rounded text-xl font-semibold shadow-lg"> Add </button>
          </div>
        </form>
        {message && (
          <p className={`text-center mt-4 text-lg font-medium ${isError ? "text-red-600" : "text-green-600"}`}> {message} </p>
        )}               
      </div>
    </>
  )
}
export default AddCustomer