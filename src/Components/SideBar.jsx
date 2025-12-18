import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { AiFillDashboard, AiFillMedicineBox } from "react-icons/ai";
import { IoMdPeople } from "react-icons/io";
import { FaBook, FaFileInvoice } from "react-icons/fa";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import { PiHandshakeLight } from "react-icons/pi";
import { BiSolidPurchaseTag } from "react-icons/bi";
import Logo from './Logo';

const SideBar = () => {
    const [profileName, setProfileName] = useState("Admin User");
    const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
    const [isCustomerOpen, setIsCustomerOpen] = useState(false);
    const [isMedicineOpen, setIsMedicineOpen] = useState(false);
    const [isSuppliersOpen, setIsSuppliersOpen] = useState(false);
    const [isPurchasesOpen, setIsPurchasesOpen] = useState(false);
    const [isReportsOpen, setIsReportsOpen] = useState(false);
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser && storedUser.name) {
            setProfileName(storedUser.name);
        }
    }, []);

    return (
        <div className='bg-white p-4 min-h-screen w-64 float-left rounded-xl scroll-auto border-r-2 border-emerald-200 shadow-lg'>
            {/* Logo Div */}
            <Logo/>

            {/* Profile Photo */}
            <div className='mt-6 flex flex-col items-center'>
                <img src='https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMHBob3RvfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60' alt='Profile' className='w-24 h-24 rounded-full border-4 border-emerald-400 shadow-md'
                />
                <h3 className='mt-1 text-lg font-semibold text-gray-800'>{profileName}</h3>
            </div>

            {/* Navigation Links */}
            <div className='mt-5 flex flex-col gap-2'>

                {/* ------------Dashborad------------ */}
                <div className='flex items-center space-x-1 cursor-pointer '>
                    <AiFillDashboard className='text-emerald-500 text-xl mb-2' />
                    <Link to="/dashboard" className="text-gray-700 hover:text-emerald-500 font-medium mb-2">Dashboard</Link>
                </div>

                {/* ---------Invoice Section------------ */}
                <div>
                    <div className="flex justify-between items-center cursor-pointer hover:text-emerald-500" onClick={() => setIsInvoiceOpen(!isInvoiceOpen)}>
                        <div className="flex items-center space-x-2">
                            <FaFileInvoice className='text-emerald-500 text-xl mb-2' />
                            <a href='#' className='text-gray-700 hover:text-emerald-500 font-medium mb-2'>Invoice</a>
                        </div>
                        {isInvoiceOpen ? (
                            <FaChevronUp className="text-emerald-500" />
                        ) : (
                            <FaChevronDown className="text-emerald-500" />
                        )}
                    </div>
                    {/* Dropdown List */}
                    <div className={`ml-8 overflow-hidden transition-all duration-500 ease-in-out ${isInvoiceOpen ? "max-h-40 mt-[1px] opacity-100" : "max-h-0 opacity-0"}`}>
                        <div className="flex flex-col gap-2 text-sm text-gray-600">
                            <Link to="/dashboard/new-invoice" className="hover:text-emerald-500">New Invoice</Link>
                            <Link to="/dashboard/manage-invoice" className="hover:text-emerald-500">Manage Invoice</Link>
                        </div>
                    </div>
                </div >

                {/* ------------Customer Section-------------- */}
                <div>
                    <div className="flex justify-between items-center cursor-pointer hover:text-emerald-500" onClick={() => setIsCustomerOpen(!isCustomerOpen)}>
                        <div className="flex items-center space-x-2">
                            <PiHandshakeLight className='text-emerald-500 text-xl mb-2' />
                            <a href='#' className='text-gray-700 hover:text-emerald-500 font-medium mb-2'>Customer</a>
                        </div>
                        {isCustomerOpen ? (
                            <FaChevronUp className="text-emerald-500" />
                        ) : (
                            <FaChevronDown className="text-emerald-500" />
                        )}
                    </div>
                    {/* Dropdown List */}
                    <div className={`ml-8 overflow-hidden transition-all duration-500 ease-in-out ${isCustomerOpen ? "max-h-40 mt-[1px] opacity-100" : "max-h-0 opacity-0"}`}>
                        <div className="flex flex-col gap-2 text-sm text-gray-600">
                            <Link to="/dashboard/add-customer" className="hover:text-emerald-500">Add Customer</Link>
                            <Link to="/dashboard/manage-customer" className="hover:text-emerald-500">Manage Customer</Link>
                        </div>
                    </div>
                </div>

                {/* --------Medicine Section------------ */}
                <div>
                    <div className="flex justify-between items-center cursor-pointer hover:text-emerald-500" onClick={() => setIsMedicineOpen(!isMedicineOpen)}>
                        <div className="flex items-center space-x-2">
                            <AiFillMedicineBox className='text-emerald-500 text-xl mb-2' />
                            <a href='#' className='text-gray-700 hover:text-emerald-500 font-medium mb-2'>Medicine</a>
                        </div>
                        {isMedicineOpen ? (
                            <FaChevronUp className="text-emerald-500" />
                        ) : (
                            <FaChevronDown className="text-emerald-500" />
                        )}
                    </div>
                    {/* Dropdown List */}
                    <div className={`ml-8 overflow-hidden transition-all duration-500 ease-in-out ${isMedicineOpen ? "max-h-40 mt-[1px] opacity-100" : "max-h-0 opacity-0"}`}>
                        <div className="flex flex-col gap-2 text-sm text-gray-600">
                            <Link to="/dashboard/add-medicine" className="hover:text-emerald-500">Add Medicine</Link>
                            <Link to="/dashboard/manage-medicine" className="hover:text-emerald-500">Manage Medicine</Link>
                            <Link to="/dashboard/manage-stock" className="hover:text-emerald-500">Manage Stock</Link>
                        </div>
                    </div>
                </div>

                {/* ------------Suppliers Section------------  */}
                <div>
                    <div className="flex justify-between items-center cursor-pointer hover:text-emerald-500" onClick={() => setIsSuppliersOpen(!isSuppliersOpen)}>
                        <div className="flex items-center space-x-2">
                            <IoMdPeople className='text-emerald-500 text-xl mb-2' />
                            <a href='#' className='text-gray-700 hover:text-emerald-500 font-medium mb-2'>Supplier</a>
                        </div>
                        {isSuppliersOpen ? (
                            <FaChevronUp className="text-emerald-500" />
                        ) : (
                            <FaChevronDown className="text-emerald-500" />
                        )}
                    </div>
                    {/* Dropdown List */}
                    <div className={`ml-8 overflow-hidden transition-all duration-500 ease-in-out ${isSuppliersOpen ? "max-h-40 mt-[1px] opacity-100" : "max-h-0 opacity-0"}`}>
                        <div className="flex flex-col gap-2 text-sm text-gray-600">
                            <Link to="/dashboard/add-supplier" className="hover:text-emerald-500">Add Supplier</Link>
                            <Link to="/dashboard/manage-supplier" className="hover:text-emerald-500">Manage Supplier</Link>
                        </div>
                    </div>
                </div>

                {/* ------------Purchase Section------------  */}
                <div>
                    <div className="flex justify-between items-center cursor-pointer hover:text-emerald-500" onClick={() => setIsPurchasesOpen(!isPurchasesOpen)}>
                        <div className="flex items-center space-x-2">
                            <BiSolidPurchaseTag className='text-emerald-500 text-xl mb-2' />
                            <a href='#' className='text-gray-700 hover:text-emerald-500 font-medium mb-2'>Purchase</a>
                        </div>
                        {isPurchasesOpen ? (
                            <FaChevronUp className="text-emerald-500" />
                        ) : (
                            <FaChevronDown className="text-emerald-500" />
                        )}
                    </div>
                    {/* Dropdown List */}
                    <div className={`ml-8 overflow-hidden transition-all duration-500 ease-in-out ${isPurchasesOpen ? "max-h-40 mt-[1px] opacity-100" : "max-h-0 opacity-0"}`}>
                        <div className="flex flex-col gap-2 text-sm text-gray-600">
                            <Link to="/dashboard/add-purchase" className="hover:text-emerald-500">Add Purchase</Link>
                            <Link to="/dashboard/manage-purchase" className="hover:text-emerald-500">Manage Purchase</Link>
                        </div>
                    </div>
                </div>


                {/* ------------Reports Section------------  */}
                <div>
                    <div className="flex justify-between items-center cursor-pointer hover:text-emerald-500" onClick={() => setIsReportsOpen(!isReportsOpen)}>
                        <div className="flex items-center space-x-2">
                            <FaBook className='text-emerald-500 text-xl mb-2' />
                            <a href='#' className='text-gray-700 hover:text-emerald-500 font-medium mb-2'>Reports</a>
                        </div>
                        {isReportsOpen ? (<FaChevronUp className="text-emerald-500" />) : (<FaChevronDown className="text-emerald-500" />)}
                    </div>
                    {/* Dropdown List */}
                    <div className={`ml-8 overflow-hidden transition-all duration-500 ease-in-out ${isReportsOpen ? "max-h-40 mt-[1px] opacity-100" : "max-h-0 opacity-0"}`}>
                        <div className="flex flex-col gap-2 text-sm text-gray-600">
                            <Link to="/dashboard/sales-report" className="hover:text-emerald-500">Sales Report</Link>
                            <Link to="/dashboard/purchase-report" className="hover:text-emerald-500">Purchase Report</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default SideBar