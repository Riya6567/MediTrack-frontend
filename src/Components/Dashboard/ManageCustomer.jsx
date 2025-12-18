import { useEffect, useState } from 'react'
import axios from "axios";
import Settings from '../Settings';
import { FaSearch } from "react-icons/fa";
const ManageCustomer = () => {
    const [customers, setCustomers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredCustomers, setFilteredCustomers] = useState([]);
    const [editingCustomerId, setEditingCustomerId] = useState(null);
    const [editData, setEditData] = useState({});
    // Fetch all customers
    useEffect(() => {
        fetchCustomers();
    }, []);
    const fetchCustomers = async () => {
        try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/customers`);
        setCustomers(response.data);
        setFilteredCustomers(response.data);
        } catch (error) {
        console.error("Error fetching customers:", error);
        }
    };
    // Handle search
    const handleSearch = (e) => {
        const term = e.target.value.toLowerCase();
        setSearchTerm(term);
        const filtered = customers.filter(
        (m) =>
            m.name.toLowerCase().includes(term) ||
            m.doctorName.toLowerCase().includes(term)
        );
        setFilteredCustomers(filtered);
    };
    // Start editing
    const handleEdit = (customer) => {
        setEditingCustomerId(customer._id);
        setEditData({ ...customer });
    };
    // Cancel editing
    const handleCancel = () => {
        setEditingCustomerId(null);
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
        await axios.put(`${import.meta.env.VITE_API_URL}/api/customers/${id}`, editData);
        fetchCustomers();
        setEditingCustomerId(null);
        setEditData({});
        } catch (error) {
        console.error("Error updating customer:", error);
        }
    };
    // Delete medicine
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this customer?")) return;
        try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/api/customers/${id}`);
        fetchCustomers();
        } catch (error) {
        console.error("Error deleting customers:", error);
        }
    };
    return (
        <>
        {/* Header */}
        <div className="relative">
            <div className="flex items-center justify-between mb-6">
            <div>
                <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Manage Customer</h1>
                <p className="text-gray-700 text-xl">Manage Existing Customers</p>
            </div>
            <div><Settings /></div>
            </div>
        </div>
        <hr className="shadow-xl text-emerald-500 border-1" />
        {/* Search */}
        <div className="mt-6 mb-6 flex justify-center">
        <div className="relative w-1/2">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-500 text-lg" />
            <input type="text" placeholder="Search by Customer's or Doctor's Name..." value={searchTerm} onChange={handleSearch} className="w-[80%]  p-2 pl-10 border-2 border-emerald-600 rounded-md focus:ring-2 focus:ring-emerald-500"/>
        </div>
        </div>
        {/* Table */}
        <div className="overflow-x-auto rounded-lg shadow-lg">
            <table className="min-w-full bg-white border border-emerald-200">
                <thead className="bg-emerald-500 text-white text-lg font-stretch-expanded">
                    <tr>
                    <th className="py-3 px-4 text-left">Sl No.</th>
                    <th className="py-3 px-4 text-left">Customer Name</th>
                    <th className="py-3 px-4 text-left">Contact Number</th>
                    <th className="py-3 px-4 text-left">Address</th>
                    <th className="py-3 px-4 text-left">Doctor's Name</th>
                    <th className="py-3 px-4 text-left">Doctor's Address</th>
                    <th className="py-3 px-4 text-left">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer, index) => (
                        <tr key={customer._id} className="border-b even:bg-gray-100 hover:bg-emerald-50 transition-colors">
                        <td className="py-3 px-4">{index + 1}</td>
                        {/* If in edit mode */}
                        {editingCustomerId === customer._id ? (
                            <>
                            <td className="py-3 px-4">
                                <input type="text" name="customerName" value={editData.customerName} onChange={handleChange} className="border p-1 rounded w-full"/>
                            </td>
                            <td className="py-3 px-4">
                                <input type="number" name="customerContactNumber" value={editData.customerContactNumber} onChange={handleChange} className="border p-1 rounded w-full"/>
                            </td>
                            <td className="py-3 px-4">
                                <textarea name="customerAddress" value={editData.customerAddress} onChange={handleChange} className="border p-1 rounded w-full"/>
                            </td>
                            <td className="py-3 px-4">
                                <input type="text" name="doctorName" value={editData.doctorName} onChange={handleChange} className="border p-1 rounded w-full"/>
                            </td>
                            <td className="py-3 px-4">
                                <textarea name="doctorAddress" value={editData.doctorAddress} onChange={handleChange} className="border p-1 rounded w-full"/>
                            </td>
                            <td className="py-3 px-4 flex gap-2">
                                <button onClick={() => handleSave(customer._id)} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Save</button>
                                <button onClick={handleCancel} className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600">Cancel</button>
                            </td>
                            </>
                        ) : (
                            <>
                            {/* Normal row display */}
                            <td className="py-3 px-4">{customer.customerName}</td>
                            <td className="py-3 px-4">{customer.customerContactNumber}</td>
                            <td className="py-3 px-4">{customer.customerAddress}</td>
                            <td className="py-3 px-4">{customer.doctorName}</td>
                            <td className="py-3 px-4">{customer.doctorAddress}</td>
                            <td className="py-3 px-4 flex gap-2">
                                <button onClick={() => handleEdit(customer)} className="bg-blue-500 text-white px-3 py-1 cursor-pointer rounded hover:bg-blue-600">Edit</button>
                                <button onClick={() => handleDelete(customer._id)} className="bg-red-500 text-white px-3 py-1 cursor-pointer rounded hover:bg-red-600">Delete</button>
                            </td>
                            </>
                        )}
                        </tr>
                    ))
                    ) : (
                    <tr>
                        <td colSpan="7" className="text-center py-4 text-gray-500 font-medium">
                        No Customer found.
                        </td>
                    </tr>
                    )}
                </tbody>
            </table>
        </div>
        </>
    )
}
export default ManageCustomer