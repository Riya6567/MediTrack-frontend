import { useEffect, useState } from "react";
import axios from "axios";
import Settings from "../Settings";
import { FaSearch, FaEdit } from "react-icons/fa";
const ManageStock = () => {
    const [stocks, setStocks] = useState([]);
    const [searchField, setSearchField] = useState("medicine");
    const [searchValue, setSearchValue] = useState("");
    const [filter, setFilter] = useState("all");
    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_API_URL}/api/stocks`)
            .then((res) => setStocks(res.data))
            .catch((err) => console.error("Error fetching stock data:", err));
    }, []);
    const filteredStocks = stocks
        .filter((item) => {
            if (searchField === "medicine") {
                return item.medicineName.toLowerCase().includes(searchValue.toLowerCase());
            } else if (searchField === "batch") {
                return item.batchId.toLowerCase().includes(searchValue.toLowerCase());
            } else if (searchField === "supplier") {
                return item.supplier.toLowerCase().includes(searchValue.toLowerCase());
            }
            return true;
        })
        .filter((item) => {
            if (filter === "outOfStock") return item.quantity === 0;
            if (filter === "expired") return new Date(item.expiryDate) < new Date();
            return true;
        });
    return (
        <>
            <div className="relative">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Manage Stock</h1>
                        <p className="text-gray-700 text-xl">Manage Existing Stock</p>
                    </div>
                    <div><Settings /></div>
                </div>
            </div>
            <hr className="shadow-xl text-emerald-500 border-1" />
            {/* Search Bar */}
            <div className="flex items-center gap-3 mb-6 mt-6">
                <select value={searchField} onChange={(e) => setSearchField(e.target.value)} className="border border-gray-400 rounded-lg p-2 hover:border-emerald-500 transition">
                    <option value="medicine">By Medicine Name</option>
                    <option value="batch">By Batch ID</option>
                    <option value="supplier">By Supplier Name</option>
                </select>
                <div className="relative flex-grow">
                    <input type="text" placeholder="Search..." value={searchValue} onChange={(e) => setSearchValue(e.target.value)} className="border border-gray-400 rounded-lg p-2 w-full pl-10 hover:border-emerald-500 transition"/>
                    <FaSearch className="absolute top-3 left-3 text-gray-500" />
                </div>
                {/* Filter buttons */}
                <button onClick={() => setFilter("outOfStock")} className="bg-red-500 text-white px-4 py-2 cursor-pointer rounded hover:bg-red-600 transition">Out of Stock</button>
                <button onClick={() => setFilter("expired")} className="bg-yellow-500 text-white px-4 py-2 cursor-pointer rounded hover:bg-yellow-600 transition">Expired</button>
                <button onClick={() => setFilter("all")} className="bg-green-500 text-white px-4 py-2 cursor-pointer rounded hover:bg-green-600 transition">Refresh</button>
            </div>
            {/* Stock Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-emerald-200">
                    <thead className="bg-emerald-500 text-white text-lg font-stretch-expanded">
                        <tr>
                            <th className="py-3 px-4 text-left">Sl</th>
                            <th className="py-3 px-4 text-left">Medicine Name</th>
                            <th className="py-3 px-4 text-left">Batch ID</th>
                            <th className="py-3 px-4 text-left">Exp. Date</th>
                            <th className="py-3 px-4 text-left">Stock.</th>
                            <th className="py-3 px-4 text-left">M.R.P</th>
                            <th className="py-3 px-4 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStocks.length > 0 ? (
                            filteredStocks.map((stock, index) => (
                                <tr key={stock._id} className="border-b hover:bg-emerald-50 even:bg-gray-100 transition-colors">
                                    <td className="py-3 px-4">{index + 1}</td>
                                    <td className="py-3 px-4">{stock.medicineName}</td>
                                    <td className="py-3 px-4">{stock.batchId}</td>
                                    <td className="py-3 px-4">
                                        {new Date(stock.expiryDate).toLocaleString("default", {
                                            month: "2-digit",
                                            year: "2-digit",
                                        })}
                                    </td>
                                    <td className="py-3 px-4">{stock.stock}</td>
                                    <td className="py-3 px-4">{stock.price}</td>
                                    <td className="py-3 px-4">
                                        <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 cursor-pointer transition"><FaEdit /></button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="9" className="text-center py-4 text-gray-500"> No stock records found. </td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};
export default ManageStock;