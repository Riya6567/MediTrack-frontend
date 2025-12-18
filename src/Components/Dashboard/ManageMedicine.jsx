import React, { useEffect, useState } from "react";
import axios from "axios";
import Settings from '../Settings';
import { FaSearch } from "react-icons/fa";
const ManageMedicine = () => {
  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [editingMedicineId, setEditingMedicineId] = useState(null);
  const [editData, setEditData] = useState({});
  // Fetch all medicines
  useEffect(() => {
    fetchMedicines();
  }, []);
  const fetchMedicines = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/medicines`);
      setMedicines(response.data);
      setFilteredMedicines(response.data);
    } catch (error) {
      console.error("Error fetching medicines:", error);
    }
  };
  // Handle search
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = medicines.filter(
      (m) =>
        m.medicineName.toLowerCase().includes(term) ||
        m.medicineBrand.toLowerCase().includes(term)
    );
    setFilteredMedicines(filtered);
  };
  // Start editing
  const handleEdit = (medicine) => {
    setEditingMedicineId(medicine._id);
    setEditData({ ...medicine });
  };
  // Cancel editing
  const handleCancel = () => {
    setEditingMedicineId(null);
    setEditData({});
  };
  // Handle input change in editable fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };
  // Save edited data
  const handleSave = async (id) => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/medicines/${id}`, editData);
      fetchMedicines();
      setEditingMedicineId(null);
      setEditData({});
    } catch (error) {
      console.error("Error updating medicine:", error);
    }
  };
  // Delete medicine
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medicine?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/medicines/${id}`);
      fetchMedicines();
    } catch (error) {
      console.error("Error deleting medicine:", error);
    }
  };
  return (
    <>
      {/* Header */}
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Manage Medicines</h1>
            <p className="text-gray-700 text-xl">Manage Existing Medicines</p>
          </div>
          <div><Settings /></div>
        </div>
      </div>
      <hr className="shadow-xl text-emerald-500 border-1" />
      <div className="mt-6 mb-6 flex justify-center">
        <div className="relative w-1/2">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-500 text-lg" />
          <input type="text" placeholder="Search by Medicine Name or Brand..." value={searchTerm} onChange={handleSearch} className="w-[80%]  p-2 pl-10 border-2 border-emerald-600 rounded-md focus:ring-2 focus:ring-emerald-500"/>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full bg-white border border-emerald-200">
          <thead className="bg-emerald-500 text-white text-lg font-stretch-expanded">
            <tr>
              <th className="py-3 px-4 text-left">Sl</th>
              <th className="py-3 px-4 text-left">Batch ID</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Brand</th>
              <th className="py-3 px-4 text-left">Price (₹)</th>
              <th className="py-3 px-4 text-left">Stock</th>
              <th className="py-3 px-4 text-left">Expiry Date</th>
              <th className="py-3 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicines.length > 0 ? (
              filteredMedicines.map((medicine, index) => (
                <tr key={medicine._id} className="border-b hover:bg-emerald-50 even:bg-gray-100 transition-colors">
                  <td className="py-3 px-4">{index + 1}</td>

                  {/* If in edit mode */}
                  {editingMedicineId === medicine._id ? (
                    <>
                    <td className="py-3 px-4">
                        <input type="text" name="batchId" value={editData.batchId} onChange={handleChange} className="border p-1 rounded w-full"/>
                      </td>                    
                      <td className="py-3 px-4">
                        <input type="text" name="medicineName" value={editData.medicineName} onChange={handleChange} className="border p-1 rounded w-full"/>
                      </td>
                      <td className="py-3 px-4">
                        <input type="text" name="medicineBrand" value={editData.medicineBrand} onChange={handleChange} className="border p-1 rounded w-full"/>
                      </td>
                      <td className="py-3 px-4">
                        <input type="number" name="price" value={editData.price} onChange={handleChange} className="border p-1 rounded w-full"/>
                      </td>
                      <td className="py-3 px-4">
                        <input type="number" name="stock" value={editData.stock} onChange={handleChange} className="border p-1 rounded w-full"/>
                      </td>
                      <td className="py-3 px-4">
                        <input type="date" name="expiryDate" value={editData.expiryDate?editData.expiryDate.split("T")[0]:""} onChange={handleChange} className="border p-1 rounded w-full"/>
                      </td>
                      <td className="py-3 px-4 flex gap-2">
                        <button onClick={() => handleSave(medicine._id)} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Save</button>
                        <button onClick={handleCancel} className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      {/* Normal row display */}
                      <td className="py-3 px-4">{medicine.batchId}</td>
                      <td className="py-3 px-4">{medicine.medicineName}</td>
                      <td className="py-3 px-4">{medicine.medicineBrand}</td>
                      <td className="py-3 px-4">{medicine.price}</td>
                      <td className="py-3 px-4">{medicine.stock}</td>
                      <td className="py-3 px-4">{new Date(medicine.expiryDate).toLocaleDateString()}</td>
                      <td className="py-3 px-4 flex gap-2">
                        <button onClick={() => handleEdit(medicine)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Edit</button>
                        <button onClick={() => handleDelete(medicine._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))
            ) : (
              <tr><td colSpan="8" className="text-center py-4 text-gray-500 font-medium">No medicines found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};
export default ManageMedicine;