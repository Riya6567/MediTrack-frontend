import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Settings from "../Settings";
const AddPurchase = () => {
  const navigate = useNavigate();
  const [allSuppliers, setAllSuppliers] = useState([]);
  const [allMedicines, setAllMedicines] = useState([]);
  const [supplierName, setSupplierName] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [rows, setRows] = useState([
    { medicine: "", batch: "", expiry: "", qty: 0, mrp: 0, amount: 0 }
  ]);
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/suppliers`)
      .then((res) => res.json())
      .then((data) => setAllSuppliers(data.data || []))
      .catch((err) => console.log(err));
    fetch(`${import.meta.env.VITE_API_URL}/api/medicines`)
      .then((res) => res.json())
      .then((data) => setAllMedicines(Array.isArray(data) ? data : data.data || []))
      .catch((err) => console.log(err));
  }, []);
  const handleRowChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] =
      field === "qty" || field === "mrp" ? Number(value) : value;
    if (field === "medicine") {
      const selected = allMedicines.find((m) => m.medicineName === value);
      if (selected) {
        updatedRows[index].batch = selected.batchId || "";
        updatedRows[index].expiry = selected.expiryDate?.substring(0, 10) || "";
        updatedRows[index].mrp = Number(selected.price || 0);
      }
    }
    updatedRows[index].amount =
      Number(updatedRows[index].qty) * Number(updatedRows[index].mrp);
    setRows(updatedRows);
  };
  const addRow = () => {
    setRows([
      ...rows,
      { medicine: "", batch: "", expiry: "", qty: 0, mrp: 0, amount: 0 }
    ]);
  };
  const removeRow = (index) => {
    if (rows.length === 1) return;
    setRows(rows.filter((_, i) => i !== index));
  };
  const grandTotal = rows.reduce((sum, r) => sum + r.amount, 0);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const purchaseData = {
      supplierName,
      invoiceNumber,
      purchaseDate,
      items: rows.map(r => ({
        medicineName: r.medicine,
        batchId: r.batch,
        expiryDate: r.expiry,
        qty: r.qty,
        price: r.mrp,
        amount: r.amount
      })),
      grandTotal
    };
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/purchase`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(purchaseData)
      });
      if (response.ok) {
        alert("Purchase Added Successfully!");
        // navigate("/dashboard/add-purchase");
      } else {
        alert("Error saving purchase");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };
  return (
    <>
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Add Purchase</h1>
            <p className="text-gray-700 text-xl">Add New Purchase</p>
          </div>
          <Settings />
        </div>
      </div>
      <hr className="shadow-xl text-emerald-500 border-1" />
      <form onSubmit={handleSubmit} className="bg-white p-6 mt-10 w-full rounded-lg shadow border border-emerald-200 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block font-semibold mb-1">Supplier Name:</label>
            <select value={supplierName} onChange={(e) => setSupplierName(e.target.value)} className="w-full border rounded p-2" >
              <option value="">-- Select Supplier --</option>
              {allSuppliers.map((sup) => (
                <option key={sup._id} value={sup.supplierName}> {sup.supplierName} </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Invoice Number:</label>
            <input type="text" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} className="w-full border rounded p-2" placeholder="Invoice Number" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Date:</label>
            <input type="date" value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)} className="w-full border rounded p-2"/>
          </div>
        </div>
        <button type="button" className="text-emerald-600 font-semibold cursor-pointer" onClick={() => navigate("/dashboard/add-supplier")}>+ Add New Supplier</button>
        <div className="overflow-x-auto shadow-lg">
          <table className="w-full border mt-4 border-emerald-200 rounded-lg">
            <thead className="bg-emerald-100">
              <tr>
                <th className="p-2 border">Medicine</th>
                <th className="p-2 border">Batch</th>
                <th className="p-2 border">Expiry</th>
                <th className="p-2 border">Qty</th>
                <th className="p-2 border">MRP</th>
                <th className="p-2 border">Amount</th>
                <th className="p-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  <td className="border p-2">
                    <select className="w-full border p-1 rounded" value={row.medicine} onChange={(e) => handleRowChange(index, "medicine", e.target.value)}>
                      <option value="">-- Select Medicine --</option>
                      {allMedicines.map((med) => (
                        <option key={med._id} value={med.medicineName}> {med.medicineName} </option>
                      ))}
                    </select>
                  </td>
                  <td className="border p-2">
                    <input className="w-full border p-1 rounded" value={row.batch} readOnly />
                  </td>
                  <td className="border p-2">
                    <input type="date" className="w-full border p-1 rounded" value={row.expiry} readOnly />
                  </td>
                  <td className="border p-2">
                    <input type="number" className="w-full border p-1 rounded" value={row.qty} onChange={(e) => handleRowChange(index, "qty", e.target.value)} />
                  </td>
                  <td className="border p-2">
                    <input type="number" className="w-full border p-1 rounded" value={row.mrp} readOnly />
                  </td>
                  <td className="border p-2 text-center"> {row.amount} </td>
                  <td className="border p-2 text-center flex justify-center gap-2">
                    <button type="button" className="bg-emerald-500 text-white px-3 py-1 rounded" onClick={addRow}>+</button>
                    <button type="button" className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => removeRow(index)}>-</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-end items-center gap-4 text-lg font-semibold">
          <span>Grand Total:</span>
          <input disabled value={grandTotal} className="border bg-gray-100 p-2 rounded w-40" />
        </div>
        <div className="flex justify-center">
          <button className="bg-emerald-600 text-white px-10 py-2 rounded-lg text-lg hover:bg-emerald-700">ADD</button>
        </div>
      </form>
    </>
  );
};
export default AddPurchase;