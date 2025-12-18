import { useEffect, useState } from "react";
import axios from "axios";
import Settings from "../Settings";
import { FaSearch } from "react-icons/fa";

const ManageSupplier = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredSuppliers, setFilteredSuppliers] = useState([]);
  const [editingSupplierId, setEditingSupplierId] = useState(null);
  const [editData, setEditData] = useState({});
  // ✅ Fetch all suppliers
  useEffect(() => {
    fetchSuppliers();
  }, []);
  const fetchSuppliers = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/suppliers`);
      const data = response.data.data || []; // backend returns { success, data }
      setSuppliers(data);
      setFilteredSuppliers(data);
    } catch (error) {
      console.error("❌ Error fetching suppliers:", error);
    }
  };
  // ✅ Handle search
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = suppliers.filter(
      (s) =>
        s.supplierName.toLowerCase().includes(term) ||
        s.supplierEmail.toLowerCase().includes(term)
    );
    setFilteredSuppliers(filtered);
  };
  // ✅ Start editing
  const handleEdit = (supplier) => {
    setEditingSupplierId(supplier._id);
    setEditData({ ...supplier });
  };
  // ✅ Cancel editing
  const handleCancel = () => {
    setEditingSupplierId(null);
    setEditData({});
  };
  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };
  // ✅ Save edited data
  const handleSave = async (id) => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/suppliers/${id}`, editData);
      fetchSuppliers();
      setEditingSupplierId(null);
      setEditData({});
    } catch (error) {
      console.error("❌ Error updating supplier:", error);
    }
  };
  // ✅ Delete supplier
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this supplier?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/suppliers/${id}`);
      fetchSuppliers();
    } catch (error) {
      console.error("❌ Error deleting supplier:", error);
    }
  };
  return (
    <>
      {/* Header */}
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Manage Suppliers</h1>
            <p className="text-gray-700 text-xl">Manage Existing Suppliers</p>
          </div>
          <div><Settings /></div>
        </div>
      </div>
      <hr className="shadow-xl text-emerald-500 border-1" />

      {/* Search */}
      <div className="mt-6 mb-6 flex justify-center">
        <div className="relative w-1/2">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-500 text-lg" />
          <input type="text" placeholder="Search by Supplier Name or Email..."value={searchTerm} onChange={handleSearch} className="w-[80%] p-2 pl-10 border-2 border-emerald-600 rounded-md focus:ring-2 focus:ring-emerald-500"/>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full bg-white border border-emerald-200">
          <thead className="bg-emerald-500 text-white text-lg">
            <tr>
              <th className="py-3 px-4 text-left">Sl No.</th>
              <th className="py-3 px-4 text-left">Supplier Name</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Contact</th>
              <th className="py-3 px-4 text-left">Address</th>
              <th className="py-3 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredSuppliers.length > 0 ? (
              filteredSuppliers.map((supplier, index) => (
                <tr key={supplier._id} className="border-b even:bg-gray-100 hover:bg-emerald-50 transition-colors">
                  <td className="py-3 px-4">{index + 1}</td>
                  {/* If editing */}
                  {editingSupplierId === supplier._id ? (
                    <>
                      <td className="py-3 px-4">
                        <input type="text" name="supplierName" value={editData.supplierName} onChange={handleChange} className="border p-1 rounded w-full"/>
                      </td>
                      <td className="py-3 px-4">
                        <input type="email" name="supplierEmail" value={editData.supplierEmail} onChange={handleChange} className="border p-1 rounded w-full"/>
                      </td>
                      <td className="py-3 px-4">
                        <input type="text" name="supplierContactNumber" value={editData.supplierContactNumber} onChange={handleChange} className="border p-1 rounded w-full"/>
                      </td>
                      <td className="py-3 px-4">
                        <textarea name="supplierAddress" value={editData.supplierAddress} onChange={handleChange} className="border p-1 rounded w-full" />
                      </td>
                      <td className="py-3 px-4 flex gap-2">
                        <button onClick={() => handleSave(supplier._id)}className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Save</button>
                        <button onClick={handleCancel} className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      {/* Normal row */}
                      <td className="py-3 px-4">{supplier.supplierName}</td>
                      <td className="py-3 px-4">{supplier.supplierEmail}</td>
                      <td className="py-3 px-4">{supplier.supplierContactNumber}</td>
                      <td className="py-3 px-4">{supplier.supplierAddress}</td>
                      <td className="py-3 px-4 flex gap-2">
                        <button onClick={() => handleEdit(supplier)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Edit </button>
                        <button onClick={() => handleDelete(supplier._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))
            ) : (
              <tr><td colSpan="6" className="text-center py-4 text-gray-500 font-medium">No Supplier found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};
export default ManageSupplier;
