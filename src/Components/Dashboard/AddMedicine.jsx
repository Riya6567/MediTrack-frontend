import {useState, useEffect} from 'react'
import Settings from '../Settings'
const AddMedicine = () => {
  const [formData, setFormData] = useState({
    medicineName: "",
    medicineBrand: "",
    batchId: "",
    price: "",
    stock: "",
    expiryDate: "",
    supplierName: ""
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [suppliers, setSuppliers] = useState([]);
  const [filteredSuppliers, setFilteredSuppliers] = useState([]);
  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/suppliers`);
        const data = await response.json();
        const supplierNames = data.data?.map(s => s.supplierName) || [];
        setSuppliers(supplierNames);
      } catch (error) {
        console.error("Error fetching suppliers:", error);
      }
    };
      fetchSuppliers();
  }, []);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === "supplierName") {
      const filtered = suppliers.filter(s =>
        s.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredSuppliers(filtered);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // clear any old message
    setIsError(false);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/medicines/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        setIsError(true);
        setMessage(data.message || "Failed to add medicine.");
        return;
      }
      setIsError(false);
      setMessage("✅ Medicine added successfully!");
      // Clear form
      setFormData({ medicineName: "", medicineBrand: "", batchId: "", price: "", stock: "", expiryDate: "", supplierName: "" });
    } catch (error) {
      console.error(error);
      setIsError(true);
      setMessage("Server error. Please try again.");
    }
  };
  return (
    <>
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-emerald-700 mb-1">Add Medicine </h1>
            <p className="text-gray-700 text-xl">Add New Medicine</p>
          </div> 
          <div><Settings/></div>     
        </div>
      </div>      
      <hr className="shadow-xl text-emerald-500 border-1" />
      <div>
        <form className="bg-white p-6 mt-10 w-full rounded-lg shadow border border-emerald-200" onSubmit={handleSubmit}>
            <label className="block mb-3">
            <span className="text-gray-700 font-medium">Medicine Name:</span>
            <input type="text" name="medicineName" value={formData.medicineName} onChange={handleChange}placeholder="Enter Medicine Name" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" /> 
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Medicine Brand:</span>
            <input type="text" name="medicineBrand" value={formData.medicineBrand} onChange={handleChange} placeholder="Enter Medicine Brand" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" required/>
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Batch ID:</span>
            <input type="text" name="batchId" value={formData.batchId} onChange={handleChange} placeholder="Enter Batch ID" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400"required/>
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Medicine Price:</span>
            <input type="text" name="price" value={formData.price} onChange={handleChange} placeholder="Enter Medicine Price" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" required/>
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Medicine Stock:</span>
            <input type="text" name="stock" value={formData.stock} onChange={handleChange} placeholder="Enter Medicine Stock" className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" required/>
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Expiry Date:</span>
            <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" required/>
          </label>
          <label className="block mb-3">
            <span className="text-gray-700 font-medium">Supplier Name:</span>
            <select name="supplierName" value={formData.supplierName} onChange={handleChange} className="mt-1 p-2 border rounded w-full focus:ring-2 focus:ring-emerald-400" required>
            <option value="">-- Select Supplier Name --</option>
            {suppliers.map((name, idx) => (
              <option key={idx} value={name}> {name} </option>
            ))}
          </select>
          </label>
          <div className='flex justify-center'>
            <button type="submit" className="mt-3 w-[20%] bg-emerald-500 hover:bg-emerald-700 text-white px-4 item-center hover:scale-97 py-2 rounded text-xl font-semibold shadow-lg"> Add </button>
          </div> 
        </form>
        {message && (
          <p className={`text-center mt-4 text-lg font-medium ${isError ? "text-red-600" : "text-green-600"}`}> {message} </p>
        )}      
      </div>
    </>
  )
}
export default AddMedicine