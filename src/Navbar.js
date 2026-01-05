import React from "react";
import { Link, useNavigate } from "react-router-dom";
import logotow from "./logotow.png";

function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");
  const admin = localStorage.getItem("admin");

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("admin");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img
            src={logotow}
            alt="logo"
            style={{ height: "50px", width: "50px", marginRight: "10px" }}
          />
          <span style={{ color: "white", fontWeight: "bold" }}></span>
        </Link>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/Service">Service</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/About">About</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/Package">Our Package</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/Review">Reviews</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/Contact">Contact</Link></li>
          </ul>

          {/* Right Side Buttons */}
          <div className="d-flex align-items-center gap-3">
            {/* Guest / Not logged in */}
            {!user && !admin && (
              <>
                <Link className="btn btn-outline-light" to="/register">Register</Link>
                <Link className="btn btn-outline-light" to="/login">Login</Link>
                <Link className="btn btn-outline-light " to="/Adminlogin">Admin Login</Link>
              </>
            )}

            {/* Logged in User */}
            {user && (
              <>
                <Link className="btn btn-outline-light" to="/my-account">My Account</Link>
                <Link className="btn btn-outline-light" to="/booking">Booking</Link>
                <button onClick={logout} className="btn btn-outline-light">Logout</button>
              </>
            )}

            {/* Logged in Admin */}
            {admin && (
              <>
                <Link className="btn btn-outline-light" to="/admin/dashboard">Dashboard</Link>
                <button onClick={logout} className="btn btn-outline-light">Logout</button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
