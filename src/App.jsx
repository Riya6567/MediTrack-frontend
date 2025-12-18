import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Pages/LandingPage";

import Dashboard from "./Pages/Dashboard";
import DashboardHome from "./Pages/DashboardHome";

import AddCustomer from "./Components/Dashboard/AddCustomer";
import AddMedicine from "./Components/Dashboard/AddMedicine";
import ManageMedicine from "./Components/Dashboard/ManageMedicine";
import ManageCustomer from "./Components/Dashboard/ManageCustomer";
import MyProfile from "./Components/Dashboard/MyProfile";
import NewInvoice from "./Components/Dashboard/NewInvoice";
import AddSupplier from "./Components/Dashboard/AddSupplier";
import AddPurchase from "./Components/Dashboard/AddPurchase";
import ManageStock from "./Components/Dashboard/ManageStock";
import ManageSupplier from "./Components/Dashboard/ManageSupplier";
import SalesReport from "./Components/Dashboard/SalesReport";
import PurchaseReport from "./Components/Dashboard/PurchaseReport";
import ManageInvoice from "./Components/Dashboard/ManageInvoice";
import ManagePurchase from "./Components/Dashboard/ManagePurchase";
import Login from "./Pages/Login";

function App() {
  return (
    <>
      <Router>
       <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />        
          
          {/* Dashboard Layout */}
          <Route path="/dashboard" element={<Dashboard />}>
            {/* Child Routes (nested inside Dashboard) */}
            <Route index element={<DashboardHome />} /> {/* default page */}
            <Route path="my-profile" element={<MyProfile />} />

            <Route path="new-invoice" element={<NewInvoice />} />
            <Route path="manage-invoice" element={<ManageInvoice />} />

            <Route path="add-customer" element={<AddCustomer />} />
            <Route path="manage-customer" element={<ManageCustomer/>} />

            <Route path="add-medicine" element={<AddMedicine />} />
            <Route path="manage-medicine" element={<ManageMedicine />} />
            <Route path="manage-stock" element={<ManageStock />} />

            <Route path="add-supplier" element={<AddSupplier />} />
            <Route path="manage-supplier" element={<ManageSupplier />} />

            <Route path="add-purchase" element={<AddPurchase />} />
            <Route path="manage-purchase" element={<ManagePurchase />} />

            <Route path="sales-report" element={<SalesReport />} />
            <Route path="purchase-report" element={<PurchaseReport />} />
          </Route>
        </Routes>
     </Router> 
    
    </>
  );
}

export default App;