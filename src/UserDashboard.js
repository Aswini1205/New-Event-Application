import React from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>👋 Welcome User</h2>

      <div style={styles.cardContainer}>
        {/* Booking List Card */}
        <div style={styles.card}>
          <div style={styles.icon}>📋</div>
          <h3 style={styles.title}>Booking List</h3>
          <p style={styles.desc}>
            View and manage all your event bookings in one place.
          </p>

          <ul style={styles.list}>
            <li>✔ Upcoming events</li>
            <li>✔ Booking history</li>
            <li>✔ Event details</li>
          </ul>

          <button
            style={styles.button}
            onClick={() => navigate("/BookingList")}
          >
            View Bookings
          </button>
        </div>

        {/* My Account Card */}
        <div style={styles.card}>
          <div style={styles.icon}>👤</div>
          <h3 style={styles.title}>My Account</h3>
          <p style={styles.desc}>
            View and update your personal account information.
          </p>

          <ul style={styles.list}>
            <li>✔ Profile details</li>
            <li>✔ Contact information</li>
            <li>✔ Account settings</li>
          </ul>

          <button
            style={styles.button}
            onClick={() => navigate("/MyAccountList")}
          >
            View Account
          </button>
        </div>

        {/* Add Service Card */}
        <div style={styles.card}>
          <div style={styles.icon}>➕</div>
          <h3 style={styles.title}>Add Service</h3>
          <p style={styles.desc}>
            Edit and delete services for your events.
          </p>

          <ul style={styles.list}>
            <li>✔ Add new service</li>
            <li>✔ Edit existing service</li>
            <li>✔ Delete service</li>
          </ul>

          <button
            style={styles.button}
            onClick={() => navigate("/Addservice")}
          >
            Manage Services
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#212121ff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  heading: {
    color: "#d4af37",
    marginBottom: 35,
    fontSize: 28,
    fontWeight: "bold",
  },
  cardContainer: {
    display: "flex",
    gap: 30,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    background: "#ffffff",
    width: 300,
    padding: 25,
    borderRadius: 18,
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
  },
  icon: {
    fontSize: 40,
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#333",
  },
  desc: {
    fontSize: 14,
    color: "#555",
    marginBottom: 12,
  },
  list: {
    textAlign: "left",
    fontSize: 13,
    color: "#444",
    marginBottom: 15,
    paddingLeft: 18,
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "goldenrod",
    border: "none",
    color: "#fff",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default UserDashboard;
