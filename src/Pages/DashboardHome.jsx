import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Settings from "../Components/Settings";
import { FaUsers, FaPills, FaFileInvoice, FaHandshake, FaChartBar, FaShoppingBag } from "react-icons/fa";

const DashboardHome = () => {
  const navigate = useNavigate();
  const [customerCount, setCustomerCount] = useState(0);
  const [supplierCount, setSupplierCount] = useState(0);
  const [medicineCount, setMedicineCount] = useState(0);
  const [outOfStockCount, setOutOfStockCount] = useState(0);
  const [expiredCount, setExpiredCount] = useState(0);
  const [invoiceCount, setInvoiceCount] = useState(0);
  const [todaySales, setTodaySales] = useState(0);
  const [todayPurchase, setTodayPurchase] = useState(0);



  // Get today in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };
  // ✅ Fetch total customers
  const fetchCustomerCount = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/customers`);
      setCustomerCount(response.data.length);
    } catch (error) {
      console.error("Error fetching customer count:", error);
    }
  };

  // ✅ Fetch total suppliers
  const fetchSupplierCount = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/suppliers`);
      setSupplierCount(response.data.data?.length || 0);
    } catch (error) {
      console.error("Error fetching supplier count:", error);
    }
  };

  // ✅ Fetch total medicines
  const fetchMedicineCount = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/medicines`);

      // Check if backend sends data inside 'data' or directly as array
      const medicines = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];

      setMedicineCount(medicines.length);
    } catch (error) {
      console.error("Error fetching medicine count:", error);
    }
  };
 // ✅ Fetch out of stock count
  const fetchOutOfStockCount = async () => {
  try {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/medicines`);
    const medicines = Array.isArray(res.data) ? res.data : res.data.data || [];

    const count = medicines.filter(m => m.stock === 0).length;
    setOutOfStockCount(count);
    } catch (err) {
      console.error("Error fetching out of stock:", err);
    }
  };
  // fetch expired count
  const fetchExpiredCount = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/medicines`);
      const medicines = Array.isArray(res.data) ? res.data : res.data.data || [];

      const today = new Date();
      const count = medicines.filter(m => new Date(m.expiryDate) < today).length;
      setExpiredCount(count);
      } catch (err) {
        console.error("Error fetching expired medicines:", err);
      }
    };
    // ✅ Fetch total invoices
    const fetchInvoiceCount = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/invoices`);
      setInvoiceCount(res.data.length);
    } catch (error) {
      console.error("Error fetching invoice count:", error);
    }
  };

  // Fetch today’s sales
  const fetchTodaySales = async () => {
    try {
      const today = getTodayDate();
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/invoices/sales-report?startDate=${today}&endDate=${today}`);
      const invoices = res.data || [];
      const total = invoices.reduce((sum, inv) => sum + (inv.totalAmount || 0), 0); // use totalAmount
      setTodaySales(total);
    } catch (err) {
      console.error("Error fetching today sales:", err);
    }
  };


  // Fetch today’s purchases
  const fetchTodayPurchase = async () => {
    try {
      const today = getTodayDate();
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/purchase/purchase-report?startDate=${today}&endDate=${today}`);
      const purchases = res.data || [];
      const total = purchases.reduce((sum, p) => sum + (p.grandTotal || 0), 0);
      setTodayPurchase(total);
    } catch (err) { console.error("Error fetching today purchase:", err); }
  };

  // Fetch all stats
  const fetchAllStats = () => {
    fetchCustomerCount();
    fetchSupplierCount();
    fetchMedicineCount();
    fetchOutOfStockCount();
    fetchExpiredCount();
    fetchInvoiceCount();
    fetchTodaySales();
    fetchTodayPurchase();
  };

  // Initial + interval fetch
  useEffect(() => {
    fetchAllStats();
    const interval = setInterval(fetchAllStats, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Main Div */}
      <div className="relative">
        {/* Upper Portion */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Dashboard</h1>
            <p className="text-gray-700 text-xl">Home</p>
          </div>

          {/* Settings Icon */}
          <Settings/>
        </div>

        <hr className="shadow-xl text-emerald-500 border-1" />

        {/* Top Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 mt-6">

          {/* ✅ Total Customers */}
          <div
            className="border border-emerald-200 bg-white rounded-md p-4 shadow hover:shadow-lg transition hover:scale-105 cursor-pointer"
          >
            <p className="text-gray-700 text-lg font-medium">Total Customers</p>
            <h2 className="text-3xl font-bold text-emerald-600">
              {customerCount}
            </h2>
          </div>

          {/* ✅ Total Suppliers */}
          <div className="border border-emerald-200 bg-white rounded-md p-4 shadow hover:shadow-lg transition hover:scale-105 cursor-pointer">
            <p className="text-gray-700 text-lg font-medium">Total Suppliers</p>
            <h2 className="text-3xl font-bold text-emerald-600">
              {supplierCount}
            </h2>
          </div>


          {/* ✅ Total Medicines */}
          <div
            className="border border-emerald-200 bg-white rounded-md p-4 shadow hover:shadow-lg transition hover:scale-105 cursor-pointer"
          >
            <p className="text-gray-700 text-lg font-medium">Total Medicines</p>
            <h2 className="text-3xl font-bold text-emerald-600">
              {medicineCount}
            </h2>
          </div>

          <div className="border border-emerald-200 bg-white rounded-md p-4 shadow hover:shadow-lg transition hover:scale-105">
            <p className="text-gray-700 text-lg font-medium">Todays Report</p>
            <div className="mt-2 bg-gray-50 rounded-md p-2">
              <p className="flex justify-between text-gray-700">
                <span>Total Sales:</span>
                <span className="text-green-600 font-semibold">Rs. {todaySales}</span>
              </p>
              <p className="flex justify-between text-gray-700">
                <span>Total Purchase:</span>
                <span className="text-red-600 font-semibold">Rs. {todayPurchase}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Lower Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div className="border border-emerald-200 bg-white cursor-pointer rounded-md p-4 shadow hover:shadow-lg transition hover:scale-105">
            <p className="text-gray-700 text-lg font-medium">Out of Stock</p>
            <h2 className="text-3xl font-bold text-red-600 mt-2">{outOfStockCount}</h2>
          </div>
          <div className="border border-emerald-200 bg-white cursor-pointer rounded-md p-4 shadow hover:shadow-lg transition hover:scale-105">
            <p className="text-gray-700 text-lg font-medium">Expired</p>
            <h2 className="text-3xl font-bold text-red-600 mt-2">{expiredCount} </h2>
          </div>
          <div className="border border-emerald-200 bg-white cursor-pointer rounded-md p-4 shadow hover:shadow-lg transition hover:scale-105">
            <p className="text-gray-700 text-lg font-medium">Total Invoice</p>
            <h2 className="text-3xl font-bold text-emerald-600 mt-2">{invoiceCount} </h2>
          </div>
        </div>
        <hr className="shadow-xl text-emerald-500 border-1 mb-6" />

        {/* Quick Actions Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <button onClick={()=>navigate('new-invoice')} className="border border-emerald-300 cursor-pointer hover:scale-105 rounded-md bg-white p-5 shadow-md hover:bg-emerald-100 flex flex-col items-center justify-center transition">
            <FaFileInvoice className="text-3xl mb-2 text-gray-800" />
            <span className="text-lg font-semibold text-gray-800">Create New Invoice</span>
          </button>

          <button onClick={()=>navigate('add-customer')} className="border border-emerald-300 cursor-pointer hover:scale-105 rounded-md p-5 bg-white shadow-md hover:bg-emerald-100 flex flex-col items-center justify-center transition">
            <FaUsers className="text-3xl mb-2 text-gray-800" />
            <span className="text-lg font-semibold text-gray-800">Add New Customer</span>
          </button>

          <button onClick={()=>navigate('add-medicine')} className="border border-emerald-300 cursor-pointer hover:scale-105 rounded-md p-5 bg-white shadow-md hover:bg-emerald-100 flex flex-col items-center justify-center transition">
            <FaPills className="text-3xl mb-2 text-gray-800" />
            <span className="text-lg font-semibold text-gray-800">Add New Medicine</span>
          </button>

          <button onClick={()=>navigate('add-supplier')} className="border border-emerald-300 cursor-pointer hover:scale-105 rounded-md p-5 bg-white shadow-md hover:bg-emerald-100 flex flex-col items-center justify-center transition">
            <FaHandshake className="text-3xl mb-2 text-gray-800" />
            <span className="text-lg font-semibold text-gray-800">Add New Supplier</span>
          </button>

          <button onClick={()=>navigate('add-purchase')} className="border border-emerald-300 cursor-pointer hover:scale-105 rounded-md p-5 bg-white shadow-md hover:bg-emerald-100 flex flex-col items-center justify-center transition">
            <FaShoppingBag className="text-3xl mb-2 text-gray-800" />
            <span className="text-lg font-semibold text-gray-800">Add New Purchase</span>
          </button>

          <button onClick={()=>navigate('sales-report')} className="border border-emerald-300 cursor-pointer hover:scale-105 rounded-md p-5 bg-white shadow-md hover:bg-emerald-100 flex flex-col items-center justify-center transition">
            <FaChartBar className="text-3xl mb-2 text-gray-800" />
            <span className="text-lg font-semibold text-gray-800">Sales Report</span>
          </button>

          <button onClick={()=>navigate('purchase-report')} className="border border-emerald-300 cursor-pointer hover:scale-105 rounded-md p-5 bg-white shadow-md hover:bg-emerald-100 flex flex-col items-center justify-center transition">
            <FaChartBar className="text-3xl mb-2 text-gray-800" />
            <span className="text-lg font-semibold text-gray-800">Purchase Report</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default DashboardHome;


// import React from 'react';

// const DashboardHome = () => {
//   return (
//     <div>
//       <h1 className="text-3xl font-semibold text-emerald-700 mb-4">Dashboard</h1>
      
//       <div className="grid grid-cols-3 gap-6">
//         <div className="bg-white p-4 rounded-lg shadow border border-emerald-200">
//           <h3 className="text-lg font-medium text-gray-700">Total Customer</h3>
//           <p className="text-emerald-600 font-bold text-2xl mt-2">5</p>
//         </div>
//         <div className="bg-white p-4 rounded-lg shadow border border-emerald-200">
//           <h3 className="text-lg font-medium text-gray-700">Total Supplier</h3>
//           <p className="text-emerald-600 font-bold text-2xl mt-2">16</p>
//         </div>
//         <div className="bg-white p-4 rounded-lg shadow border border-emerald-200">
//           <h3 className="text-lg font-medium text-gray-700">Total Medicine</h3>
//           <p className="text-emerald-600 font-bold text-2xl mt-2">4</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-3 gap-6 mt-6">
//         <div className="bg-white p-4 rounded-lg shadow border border-emerald-200">
//           <h3 className="text-lg font-medium text-gray-700">Out of Stock</h3>
//           <p className="text-red-500 font-bold text-2xl mt-2">1</p>
//         </div>
//         <div className="bg-white p-4 rounded-lg shadow border border-emerald-200">
//           <h3 className="text-lg font-medium text-gray-700">Expired</h3>
//           <p className="text-red-500 font-bold text-2xl mt-2">0</p>
//         </div>
//         <div className="bg-white p-4 rounded-lg shadow border border-emerald-200">
//           <h3 className="text-lg font-medium text-gray-700">Total Invoice</h3>
//           <p className="text-emerald-600 font-bold text-2xl mt-2">2</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardHome;
