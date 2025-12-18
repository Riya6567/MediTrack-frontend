import React, { useState } from "react";
import Settings from "../Settings";
import { FaSearch } from "react-icons/fa";
import axios from "axios";

const PurchaseReport = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [purchaseList, setPurchaseList] = useState([]);
  const format = (date) => {
    return new Date(date).toISOString().split("T")[0];
  };
  const setToday = () => {
    const today = format(new Date());
    setStartDate(today);
    setEndDate(today);
    fetchPurchases(today, today);
  };
  const setLast7Days = () => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 7);
    const s = format(start);
    const e = format(end);
    setStartDate(s);
    setEndDate(e);
    fetchPurchases(s, e);
  };
  const setThisMonth = () => {
    const now = new Date();
    const s = format(new Date(now.getFullYear(), now.getMonth(), 1));
    const e = format(new Date(now.getFullYear(), now.getMonth() + 1, 0));
    setStartDate(s);
    setEndDate(e);
    fetchPurchases(s, e);
  };
  const setLastMonth = () => {
    const now = new Date();
    const s = format(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    const e = format(new Date(now.getFullYear(), now.getMonth(), 0));
    setStartDate(s);
    setEndDate(e);
    fetchPurchases(s, e);
  };
  // FETCH PURCHASE REPORT
  const fetchPurchases = async (sDate = startDate, eDate = endDate) => {
    if (!sDate || !eDate) return;
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/purchase/purchase-report?startDate=${sDate}&endDate=${eDate}`);
      setPurchaseList(res.data);
    } catch (err) {
      console.error("Error fetching purchase report:", err);
    }
  };

  // TOTAL PURCHASE AMOUNT
  const calculateTotal = () => {
    return purchaseList.reduce((sum, item) => sum + (item.grandTotal || 0), 0);
  };

  return (
    <>
      {/* Header */}
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Purchase Report</h1>
            <p className="text-gray-700 text-xl">Showing Purchase Data</p>
          </div>
          <Settings />
        </div>
      </div>
      <hr className="shadow-xl text-emerald-500 border-1 mb-6" />

      {/* DATE FILTERS */}
      <div className="flex justify-center items-center mb-4 gap-3">
        <label className="text-xl font-medium text-emerald-800">Start Date:</label>
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="rounded-md border-2 border-emerald-900 p-2"/>

        <label className="text-xl font-medium text-emerald-800">End Date:</label>
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="rounded-md border-2 border-emerald-900 p-2"/>

        {/* QUICK FILTER BUTTONS */}
        <div className="flex gap-3 mb-1">
          <button onClick={setToday} className="bg-blue-500 text-white hover:bg-blue-600 cursor-pointer px-4 py-2 rounded">Today</button>
          <button onClick={setLast7Days} className="bg-green-500 text-white hover:bg-green-600 cursor-pointer px-4 py-2 rounded">Last 7 Days</button>
          <button onClick={setThisMonth} className="bg-purple-500 text-white hover:bg-purple-600 cursor-pointer px-4 py-2 rounded">This Month</button>
          <button onClick={setLastMonth} className="bg-orange-500 text-white hover:bg-orange-600 cursor-pointer px-4 py-2 rounded">Last Month</button>
          <button onClick={() => fetchPurchases(startDate, endDate)} className="bg-emerald-500 text-white px-4 py-2 rounded-md cursor-pointer flex items-center gap-2 hover:bg-emerald-700"><FaSearch /> Search</button>
        </div>
      </div>

      {/* PURCHASE TABLE */}
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full bg-white border border-gray-300">
          <thead className="bg-emerald-500 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Sl</th>
              <th className="py-3 px-4 text-left">Purchase Date</th>
              <th className="py-3 px-4 text-left">Invoice Number</th>
              <th className="py-3 px-4 text-left">Supplier Name</th>
              <th className="py-3 px-4 text-left">Grand Total (₹)</th>
            </tr>
          </thead>
          <tbody>
            {purchaseList.map((item, index) => (
              <tr key={item._id} className="border-b hover:bg-emerald-50">
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">
                  {item.purchaseDate ? item.purchaseDate.substring(0, 10) : "--"}
                </td>
                <td className="py-3 px-4">{item.invoiceNumber}</td>
                <td className="py-3 px-4">{item.supplierName}</td>
                <td className="py-3 px-4">{item.grandTotal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* TOTAL PURCHASE */}
      <div className="flex justify-end mt-4 mr-5">
        <h2 className="text-xl bg-white rounded-md p-2 border-2 border-emerald-500 font-semibold text-emerald-700">
          Total Purchase : ₹ {calculateTotal().toFixed(2)}
        </h2>
      </div>
    </>
  );
};

export default PurchaseReport;
