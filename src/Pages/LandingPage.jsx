import { useNavigate } from "react-router-dom";
import WomanImage from "../assets/Woman_Image.png";
import ExpiryImg from "../assets/expiry.png";
import Logo from "../Components/Logo";
import { MdOutlineMail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-4 bg-white shadow-md fixed w-full top-0 z-10">
        <Logo/>

        <ul className="hidden md:flex space-x-8 font-medium">
          <li><a href="#home" className="hover:text-emerald-500 transition">Home</a></li>
          <li><a href="#features" className="hover:text-emerald-500 transition">Features</a></li>
          <li><a href="#about" className="hover:text-emerald-500 transition">About</a></li>
          <li><a href="#testimonials" className="hover:text-emerald-500 transition">Testimonials</a></li>
          <li><a href="#contact" className="hover:text-emerald-500 transition">Contact</a></li>
        </ul>
        <div className="space-x-4 items-center flex space-between">
          <button onClick={() => navigate("/login?mode=login")} className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500 text-white px-5 py-2 rounded-lg cursor-pointer hover:shadow-lg hover:opacity-90 hover:scale-105 transition-transform duration-300">
            Login / Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 pt-28 pb-20 bg-gradient-to-r from-emerald-600 to-emerald-400 text-white">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight"> Smart Medicine Stock & Expiry Tracker</h2>
          <p className="text-lg mb-6">
            Manage your medicines efficiently, track expiry dates automatically,
            and never run out of essential stock again — all in one dashboard.
          </p>
          <button onClick={()=>navigate("/login")} className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 hover:text-emerald-800 transition cursor-pointer hover:shadow-xl hover:scale-98">Get Started</button>
        </div>
        <img src={WomanImage} alt="Pharmacy Tracker" className="w-80 md:w-96 mt-10 md:mt-0 drop-shadow-xl mb-0"/>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 md:px-20 bg-white text-center scroll-mt-24">
        <h3 className="text-3xl font-bold mb-12 text-emerald-600">Key Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Feature 1  */}
          <div className="p-8 bg-gray-100 rounded-2xl shadow-md hover:shadow-lg transition hover:scale-105">
            <img src={ExpiryImg} alt="Expiry Tracking" className="w-16 mx-auto mb-4"/>
            <h4 className="text-xl font-semibold mb-2">Expiry Alerts</h4>
            <p>
              Get instant notifications for medicines nearing expiry so you can
              act quickly and reduce wastage.
            </p>
          </div>
          {/* Feature 2  */}
          <div className="p-8 bg-gray-100 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <img src="https://cdn-icons-png.flaticon.com/512/2921/2921824.png" alt="Inventory" className="w-16 mx-auto mb-4"/>
            <h4 className="text-xl font-semibold mb-2">Inventory Management</h4>
            <p>
              Track your pharmacy’s stock levels in real-time and update
              quantities with ease.
            </p>
          </div>
          {/* Feature 3  */}  
          <div className="p-8 bg-gray-100 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <img src="https://cdn-icons-png.flaticon.com/512/906/906175.png" alt="Analytics" className="w-16 mx-auto mb-4"/>
            <h4 className="text-xl font-semibold mb-2">Smart Insights</h4>
            <p>
              View data analytics on top-selling drugs, low stock alerts, and
              performance over time.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-8 md:px-20 bg-gray-50 text-center scroll-mt-24">
        <h3 className="text-3xl font-bold mb-8 text-emerald-600">About MediTrack</h3>
        <p className="max-w-3xl mx-auto text-lg text-gray-700">
          MediTrack is a modern web platform designed to simplify medicine
          inventory tracking for pharmacies. It combines smart automation
          and an easy-to-use interface built with cutting-edge technologies.
        </p>
        <img src="https://cdn-icons-png.flaticon.com/512/942/942748.png" alt="About" className="w-72 mx-auto mt-10" />
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 md:px-20 bg-white text-center scroll-mt-24">
        <h3 className="text-3xl font-bold mb-12 text-emerald-600">What Users Say</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Testimonial 1  */}
          <div className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <p className="italic mb-4">
              “This app helped us prevent losses by tracking expiry dates
              efficiently.”
            </p>
            <h4 className="font-semibold text-emerald-600">– Dr. A. Sharma</h4>
          </div>
          {/* Testimonial 2  */}
          <div className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition">
            <p className="italic mb-4">
              “Managing inventory has become so easy and stress-free!”
            </p>
            <h4 className="font-semibold text-emerald-600">– MedPlus Owner</h4>
          </div>
          {/* Testimonial 3  */}
          <div className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition ">
            <p className="italic mb-4">
              “Simple interface, great for small pharmacies. Highly recommend.”
            </p>
            <h4 className="font-semibold text-emerald-600">– RxCare Pharmacy</h4>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 md:px-20 bg-gray-50 text-center flex flex-col items-center scroll-mt-24">
        <h3 className="text-3xl font-bold mb-8 text-emerald-600">Contact Us</h3>
        <p className="mb-6 text-gray-700">Have questions or want to collaborate? Reach out to our team anytime!</p>

        {/* Contact Info Card  */}
        <div className="border-1 border-emerald-500 shadow-lg w-[30%] font-semibold rounded-lg p-6 hover:shadow-xl hover:scale-105 transition-transform duration-200">
          <div className="flex justify-center items-center gap-1">
            <MdOutlineMail className="text-xl"/>
            <a href="mailto:support.pharmastock23@gmail.com" className="hover:text-emerald-600 hover:underline transition">
              support.meditrack23@gmail.com
            </a>
          </div>
          <div className="flex justify-center items-center gap-1">
            <FaPhoneAlt />  
            <a href="tel:+916789743579" className="hover:text-emerald-600 hover:underline transition">+91 67897 43579</a>
          </div>
          <div className="flex justify-center items-center gap-1">
            <FaLocationDot />  
            <a href="https://www.google.com/maps?q=Salt+Lake+City,+Kolkata,+West+Bengal,+India" target="_blank" rel="noopener noreferrer" className=" hover:underline hover:text-emerald-600 transition">
              123 Salt Lake City, Kolkata, West Bengal, India
            </a>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-emerald-600 text-white py-6 text-center">
        <p>&copy; 2025 MediTrack. All rights reserved.</p>
      </footer>
    </div>
  );
}
