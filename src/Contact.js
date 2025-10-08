import React from "react";

function Footer() {
  return (
    <footer style={{ background: "#f8f8f8", padding: "40px 0", textAlign: "center" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          maxWidth: "1200px",
          margin: "auto",
          textAlign: "left",
        }}
      >
        <div>
          <h3>Our Locations</h3>
          <p>Mylapore</p>
          <p>Velachery</p>
          <p>T.Nager</p>
          <p>Anna Nager</p>
          <p>Teynapet</p>
        </div>

        
        <div>
          <h3>Quick Links</h3>
          <p><a href="/">Home</a></p>
          <p><a href="/About">About</a></p>
          <p><a href="/Service">Service</a></p>
          <p><a href="/Package">Package</a></p>
          <p><a href="/Booking">Booking</a></p>
          <p><a href="/Review">Review</a></p>
        </div>

        
        <div>
          <h3>Contact Info</h3>
          <p>91 9840799898</p>
          <p>91 7200410898</p>
          <p>Momentofmemoriesorganisers.com</p>
          <p>support@Momenntofmemoriesorganisers.com</p>
          <p>Mylapore, Chennai</p>
        </div>

      
        <div>
          <h3>Follow Us</h3>
          <p><a href="#">Facebook</a></p>
          <p><a href="#">Twitter</a></p>
          <p><a href="#">Instagram</a></p>
          <p><a href="#">LinkedIn</a></p>
          <p><a href="#">YouTube</a></p>
        </div>
      </div>

    
      <div style={{ marginTop: "20px", background: "#222", color: "#fff", padding: "10px" }}>
        <p>Copyright © 2025 Moment Of Memories Event Organisers | All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
