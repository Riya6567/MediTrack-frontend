import React, { useState, useEffect } from "react";
import Settings from "../Settings";
import { FaTrashAlt, FaPrint } from "react-icons/fa";
import axios from "axios";

const ManageInvoice = () => {
  const [invoices, setInvoices] = useState([]);

  // Fetch all invoices
  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/invoices`);
        setInvoices(res.data);
      } catch (err) {
        console.error("Error fetching invoices:", err);
      }
    };

    fetchInvoices();
  }, []);

  // Delete an invoice
  const deleteInvoice = async (id) => {
    if (!window.confirm("Are you sure you want to delete this invoice?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/invoices/${id}`);
      setInvoices(invoices.filter((inv) => inv._id !== id));
      alert("Invoice deleted successfully!");
    } catch (err) {
      console.error("Error deleting invoice:", err);
      alert("Failed to delete invoice");
    }
  };
  // Print invoice
  const printInvoice = (invoice) => {
    const printContent = `
      <h1>Invoice: ${invoice.invoiceNumber}</h1>
      <p>Customer: ${invoice.customerName}</p>
      <p>Date: ${new Date(invoice.createdAt).toLocaleDateString()}</p>
      <table border="1" cellspacing="0" cellpadding="5">
        <thead>
          <tr>
            <th>Medicine</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          ${invoice.items
            .map(
              (item) => `
            <tr>
              <td>${item.medicine}</td>
              <td>${item.qty}</td>
              <td>₹${item.rate}</td>
              <td>₹${item.amount}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
      <h3>Total: ₹${invoice.totalAmount}</h3>
    `;
    const newWindow = window.open();
    newWindow.document.write(printContent);
    newWindow.print();
  };
  return (
    <>
      {/* Header */}
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">
              Manage Invoice
            </h1>
            <p className="text-gray-700 text-xl">Print and Delete Invoice</p>
          </div>
          <Settings />
        </div>
      </div>
      <hr className="shadow-xl text-emerald-500 border-1 mb-6" />
      {/* Invoice Table */}
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full bg-white border border-emerald-200">
          <thead className="bg-emerald-500 text-white text-lg font-stretch-expanded">
            <tr>
              <th className="py-3 px-4 text-left">Sl</th>
              <th className="py-3 px-4 text-left">Invoice No.</th>
              <th className="py-3 px-4 text-left">Customer Name</th>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Total Amount(₹)</th>
              <th className="py-3 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {invoices.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  No invoices found.
                </td>
              </tr>
            )}
            {invoices.map((inv, index) => (
              <tr key={inv._id} className="border-b">
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">{inv.invoiceNumber}</td>
                <td className="py-3 px-4">{inv.customerName}</td>
                <td className="py-3 px-4">{new Date(inv.createdAt).toLocaleDateString()}</td>
                <td className="py-3 px-4">₹{inv.totalAmount}</td>
                <td className="py-3 px-4 flex gap-2">
                  <button onClick={() => printInvoice(inv)} className="text-blue-600"><FaPrint /></button>
                  <button onClick={() => deleteInvoice(inv._id)} className="text-red-600"><FaTrashAlt /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
export default ManageInvoice;