import { useState, useEffect } from "react";
import Settings from "../Settings";
import { FaPlus, FaTrashAlt } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const NewInvoice = () => {
  const navigate = useNavigate();
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customers, setCustomers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [invoiceItems, setInvoiceItems] = useState([
    { medicine: "", qty: 1, rate: 0, amount: 0 },
  ]);

  useEffect(() => {
    const loadData = async () => {
      const c = await axios.get(`${import.meta.env.VITE_API_URL}/api/customers`);
      const m = await axios.get(`${import.meta.env.VITE_API_URL}/api/medicines`);
      setCustomers(c.data);
      setMedicines(m.data);
    };
    loadData();
  }, []);
  
  // LOAD INVOICE NUMBER
  useEffect(() => {
    const fetchInvoiceNumber = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/invoices/latest`);
        const last = res.data?.lastInvoice || null;
        if (!last) {
          setInvoiceNumber("INV-001");
        } else {
          const num = parseInt(last.split("-")[1]) + 1;
          setInvoiceNumber(`INV-${String(num).padStart(3, "0")}`);
        }
      } catch (err) {
        console.log(err);
        setInvoiceNumber("INV-001");
      }
    };
    fetchInvoiceNumber();
  }, []);

  // UPDATE ITEM VALUES (medicine / qty / rate)
  const updateItem = (index, field, value) => {
    const updated = [...invoiceItems];
    // Convert number safely
    const safeValue =
      field === "qty" || field === "rate"
        ? value === "" ? 0 : Number(value)
        : value;
    updated[index][field] = safeValue;
    // Recalculate
    updated[index].amount =
      Number(updated[index].qty) * Number(updated[index].rate);
    setInvoiceItems(updated);
  };

  // ADD NEW ROW
  const addNewRow = () => {
    setInvoiceItems([
      ...invoiceItems,
      { medicine: "", qty: 1, rate: 0, amount: 0 },
    ]);
  };

  // DELETE ROW
  const deleteRow = (index) => {
    const updated = invoiceItems.filter((_, i) => i !== index);
    setInvoiceItems(
      updated.length
        ? updated
        : [{ medicine: "", qty: 1, rate: 0, amount: 0 }]
    );
  };

  // TOTAL AMOUNT
  const calculateTotal = () => {
    return invoiceItems.reduce((sum, item) => sum + item.amount, 0);
  };

  // SAVE INVOICE
  const saveInvoice = async () => {
    try {
      if (!customerName) return alert("Please enter customer name");
      await axios.post(`${import.meta.env.VITE_API_URL}/api/invoices`, {
        invoiceNumber,
        customerName,
        items: invoiceItems,
        totalAmount: calculateTotal(),
      });
      alert("Invoice saved successfully!");
      navigate("/dashboard/manage-invoice");
    } catch (err) {
      console.error("Error saving invoice:", err);
      alert("Failed to save invoice");
    }
  };

  return (
    <>
      {/* HEADER */}
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">New Invoice</h1>
            <p className="text-gray-700 text-xl">Create Invoice</p>
          </div>
          <Settings />
        </div>
      </div>
      <hr className="shadow-xl text-emerald-500 border-1 mb-6" />

      <div className="p-6">
        {/* INVOICE NUMBER */}
        <div className="mb-4">
          <label className="block font-semibold">Invoice No:</label>
          <input value={invoiceNumber} readOnly className="border p-2 rounded-md w-full bg-gray-100"/>
        </div>

        {/* CUSTOMER */}
        <div className="mb-4">
          <label className="block font-semibold">Customer:</label>
          <select value={customerName} onChange={(e) => setCustomerName(e.target.value)}className="border p-2 w-full rounded-md bg-gray-100">
            <option value="">-- Select Customer --</option>
            {customers.map((c) => (
              <option key={c._id} value={c.customerName}>{c.customerName}</option>
            ))}
          </select>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto rounded-lg shadow-lg">
          <table className="min-w-full bg-white border border-gray-300">
            <thead className="bg-emerald-600 text-white">
              <tr>
                <th className="p-2">Medicine</th>
                <th className="p-2">Qty</th>
                <th className="p-2">Rate</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {invoiceItems.map((item, index) => (
                <tr key={index} className="border-b">
                  {/* MEDICINE */}
                  <td className="p-2">
                    <select value={item.medicine} onChange={(e) => {
                        const selectedMedicine = medicines.find(
                          (m) => m.medicineName === e.target.value
                        );
                        // Update selected medicine name
                        updateItem(index, "medicine", e.target.value);

                        // Auto-fill rate from DB price
                        if (selectedMedicine) {
                          updateItem(index, "rate", selectedMedicine.price);
                        }
                      }}
                      className="border p-2 w-full">
                      <option value="">-- Select Medicine --</option>
                      {medicines.map((m) => (
                        <option key={m._id} value={m.medicineName}>
                          {m.medicineName}
                        </option>
                      ))}
                    </select>
                  </td>
                  {/* QTY */}
                  <td className="p-2">
                    <input type="number" value={item.qty}onChange={(e) =>updateItem(index, "qty", e.target.value)} className="border p-2 w-full"/>
                  </td>

                  {/* RATE */}
                  <td className="p-2">
                    <input type="number" value={item.rate} onChange={(e) =>updateItem(index, "rate", e.target.value)} className="border p-2 w-full" readOnly/>
                  </td>

                  {/* AMOUNT */}
                  <td className="p-2">₹{item.amount}</td>

                  {/* DELETE */}
                  <td className="p-2 text-center">
                    <button onClick={() => deleteRow(index)}className="text-red-600"><FaTrashAlt /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ADD ROW */}
        <button onClick={addNewRow} className="mt-3 px-4 py-2 bg-emerald-600 text-white flex cursor-pointer hover:bg-emerald-700 items-center gap-2 rounded"><FaPlus /> Add Item</button>
        {/* TOTAL */}
        <div className="text-right mt-6 text-xl font-semibold">
          Total: ₹{calculateTotal()}
        </div>
        {/* SAVE BUTTON */}
        <button onClick={saveInvoice} className="mt-6 bg-emerald-700 text-white px-6 py-3 rounded font-semibold">Save Invoice</button>
      </div>
    </>
  );
};
export default NewInvoice;