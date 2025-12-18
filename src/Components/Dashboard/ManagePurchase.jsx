import React, { useState, useEffect } from "react";
import Settings from "../Settings";
import { FaSearch, FaEdit, FaTrashAlt } from "react-icons/fa";
import axios from "axios";
const ManagePurchase = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [purchaseList, setPurchaseList] = useState([]);
  // Fetch Purchase Data
  const fetchPurchases = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/purchase`);
      setPurchaseList(res.data);
    } catch (error) {
      console.log("Error fetching purchases:", error);
    }
  };
  useEffect(() => {
    fetchPurchases();
  }, []);
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };
  // Filter Data
  const filteredPurchase = purchaseList.filter((item) => {
    return (
      item.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });
  // Delete Purchase
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this purchase?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/purchase/${id}`);
      fetchPurchases();
    } catch (error) {
      console.log("Error deleting purchase:", error);
    }
  };
  return (
    <>
      {/* Header */}
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Manage Purchase</h1>
          </div>
          <Settings />
        </div>
      </div>
      <hr className="shadow-xl text-emerald-500 border-1 mb-6" />
      <div className="mt-6 mb-6 flex justify-center">
        <div className="relative w-1/2">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-500 text-lg" />
          <input
            type="text"
            placeholder="Search by Supplier Name or Invoice No..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-[80%] p-2 pl-10 border-2 border-emerald-600 rounded-md focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full bg-white border border-emerald-200">
          <thead className="bg-emerald-500 text-white text-lg font-semibold">
            <tr>
              <th className="py-3 px-4 text-left">Sl</th>
              <th className="py-3 px-4 text-left">Supplier Name</th>
              <th className="py-3 px-4 text-left">Invoice No.</th>
              <th className="py-3 px-4 text-left">Medicine Name</th>
              <th className="py-3 px-4 text-left">Purchase Date</th>
              <th className="py-3 px-4 text-left">Total Amount</th>
              <th className="py-3 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPurchase.length === 0 ? (
              <tr><td colSpan="7" className="text-center py-6 text-emerald-600 font-medium">No purchase records found.</td></tr>
            ) : (
              filteredPurchase.map((item, index) => (
                <tr key={item._id} className="border-b border-emerald-200 hover:bg-emerald-50">
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4">{item.supplierName}</td>
                  <td className="py-3 px-4">{item.invoiceNumber}</td>
                  <td className="py-3 px-4">{item.items.map(i => i.medicineName).join(", ")}</td>
                  <td className="py-3 px-4">{new Date(item.purchaseDate).toLocaleDateString()}</td>
                  <td className="py-3 px-4">₹{item.grandTotal}</td>
                  <td className="py-3 px-4 flex gap-4">
                    <button className="text-blue-600 hover:text-blue-800" onClick={() =>window.location.href = `/dashboard/purchase/edit/${item._id}`}><FaEdit size={20} /></button>
                    <button className="text-red-600 hover:text-red-800" onClick={() => handleDelete(item._id)}><FaTrashAlt size={20} /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};
export default ManagePurchase;