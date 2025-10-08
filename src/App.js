import './App.css';
import Navbar from './Navbar';  
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from './Home';
import Service from './Service';
import About from './About';
import Package from './Package';
import Booking from './Booking';
import Contact from './Contact';
import Review from './Review';

function App() {
  return (
    <Router>
      <div style={{backgroundColor:"#212121ff"}}>
        <Navbar /> 
        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/Service" element={<Service />} />
            <Route path="/package" element={<Package />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/review" element={<Review />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <Service />
          <About />
          <Package />
          <Booking />
          <Review />
          <Contact />
      </div>
    </Router>

  );
}

export default App;
