import React from "react";
import logoone from './logoone.png';
import logotow from './logotow.png';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo01"
          aria-controls="navbarTogglerDemo01"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <img style={{height:"50px",width:"50px",marginRight:"850px"}} src={logotow}/>
        <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="About">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="Service">Service</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="Package">OurPackage</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="Booking">Booking</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="Review">Reviews</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="Contact">ContactPage</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
