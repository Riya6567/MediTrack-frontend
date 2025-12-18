import { useState } from "react";
import Settings from "../Settings";
import { FaSearch } from "react-icons/fa";
import axios from "axios";

const SalesReport = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [salesList, setSalesList] = useState([]);

  // QUICK DATE FILTERS
    const setToday = () => {
    const today = new Date().toISOString().split("T")[0];
    setStartDate(today);
    setEndDate(today);
    fetchSales(today, today);
    };

    const setLast7Days = () => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 7);
    const startISO = start.toISOString().split("T")[0];
    const endISO = end.toISOString().split("T")[0];
    setStartDate(startISO);
    setEndDate(endISO);
    fetchSales(startISO, endISO);
    };

    const setThisMonth = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const startISO = start.toISOString().split("T")[0];
    const endISO = end.toISOString().split("T")[0];

    setStartDate(startISO);
    setEndDate(endISO);

    fetchSales(startISO, endISO);
    };

    const setLastMonth = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const end = new Date(now.getFullYear(), now.getMonth(), 0);

    const startISO = start.toISOString().split("T")[0];
    const endISO = end.toISOString().split("T")[0];

    setStartDate(startISO);
    setEndDate(endISO);

    fetchSales(startISO, endISO);
    };


    // Fetch Sales
    const fetchSales = async (sDate = startDate, eDate = endDate) => {
        if (!sDate || !eDate) return;
        const res = await axios.get(
            `${import.meta.env.VITE_API_URL}/api/invoices/sales-report?startDate=${sDate}&endDate=${eDate}`
        );
        setSalesList(res.data);
    };
    // Total sales calculation
    const calculateTotal = () => {
        return salesList.reduce((sum, item) => sum + item.totalAmount, 0);
    };

  return (
    <>
      {/* Header */}
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Sales Report</h1>
            <p className="text-gray-700 text-xl">Showing Sales Data</p>
          </div>
          <div>
            <Settings />
          </div>
        </div>
      </div>
      <hr className="shadow-xl text-emerald-500 border-1 mb-6" />

      {/* Start date & end date */}
      <div className="flex justify-center items-center mb-4 gap-3">
        <label className="text-xl font-medium text-emerald-800">Start Date:</label>
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="rounded-md border-2 border-emerald-900 p-2"/>

        <label className="text-xl font-medium text-emerald-800">End Date:</label>
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="rounded-md border-2 border-emerald-900 p-2"/>

        <div className="flex gap-3 mb-1">
        <button onClick={setToday} className="bg-blue-500 text-white px-4 py-2 rounded">Today</button>
        <button onClick={setLast7Days} className="bg-green-500 text-white px-4 py-2 rounded">Last 7 Days</button>
        <button onClick={setThisMonth} className="bg-purple-500 text-white px-4 py-2 rounded">This Month</button>
        <button onClick={setLastMonth} className="bg-orange-500 text-white px-4 py-2 rounded"> Last Month</button>
        <button onClick={fetchSales} className="bg-emerald-500 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-emerald-700"><FaSearch /> Search</button>
        </div>        
      </div>
      {/* Sales Table */}
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full bg-white border border-gray-300">
          <thead className="bg-emerald-500 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Sl</th>
              <th className="py-3 px-4 text-left">Sales Date</th>
              <th className="py-3 px-4 text-left">Invoice Number</th>
              <th className="py-3 px-4 text-left">Customer Name</th>
              <th className="py-3 px-4 text-left">Total Amount (₹)</th>
            </tr>
          </thead>

          <tbody>
            {salesList.map((item, index) => (
              <tr key={item._id} className="border-b hover:bg-emerald-50">
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">{item.createdAt.substring(0, 10)}</td>
                <td className="py-3 px-4">{item.invoiceNumber}</td>
                <td className="py-3 px-4">{item.customerName}</td>
                <td className="py-3 px-4">{item.totalAmount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total */}
      <div className="flex justify-end mt-4 mr-5">
        <h2 className="text-xl bg-white rounded-md p-2 border-2 border-emerald-500 font-semibold text-emerald-700">
          Total Sales : ₹ {calculateTotal().toFixed(2)}
        </h2>
      </div>
    </>
  );
};
export default SalesReport;