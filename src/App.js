import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from './Navbar';

// Main Pages
import Home from './Home';
import About from './About';
import Service from './Service';
import Package from './Package';
import Review from './Review';
import Contact from './Contact';

// User / Booking Related Pages
import Register from './Register';       // New user registration (Phone + OTP)
import Otp from './Otp';     // OTP verification
import Login from './Login';             // Existing user login (Email + Password)
import MyAccount from './MyAccount';     // Account details
import BookingPage from './Booking';     // Booking page
import Success from './Success';         // Booking success page
import Logout from './Logout';
import BookingList from './BookingList';
import MyAccouuntList from './MyAccountList'
import UserDashboard from './UserDashboard';
import Adminlogin from './Adminlogin';
import AddService from "./Addservice";

function App() {
  return (
    <Router>
      <div style={{ backgroundColor: "#212121", minHeight: "100vh" }}>
        {/* Navbar */}
        <Navbar />

        {/* Routed Pages */}
        <div style={{ padding: "20px" }}>
          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Service />} />
            <Route path="/package" element={<Package />} />
            <Route path="/review" element={<Review />} />
            <Route path="/contact" element={<Contact />} />

            {/* New User Flow */}
            <Route path="/register" element={<Register />} />      {/* Enter phone */}
            <Route path="/Otp" element={<Otp />} />   {/* OTP verification */}
            <Route path="/my-account" element={<MyAccount />} />   {/* Fill account details */}

            {/* Existing User Flow */}
            <Route path="/login" element={<Login />} />            {/* Email + Password login */}

            {/* Booking */}
            <Route path="/booking" element={<BookingPage />} />    {/* Booking form */}
            <Route path="/success" element={<Success />} />        {/* Success page */}
            <Route path="/bookinglist" element={<BookingList />} /> {/* Admin/All bookings */}

            {/* Other User Pages */}
            <Route path="/logout" element={<Logout />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/Adminlogin" element={<Adminlogin/>} />
            <Route path="/MyAccountList" element={<MyAccouuntList />} />
            <Route path="/Addservice" element={<AddService />} />


          </Routes>
        </div>

        {/* Optional Footer Sections */}
        <Service />
        <About />
        <Package />
        <Review />
        <Contact />

      </div>
    </Router>
  );
}

export default App;
