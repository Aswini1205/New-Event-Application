import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.icon}>✓</div>

        <h2 style={styles.title}>Booking Successful!</h2>
        <p style={styles.text}>
          Thank you for your booking.  
          <br />
          Our team will contact you soon.
        </p>

        <p style={styles.note}>
          <strong>Note:</strong> Our team will contact you within <b>5 hours</b>.<br />
          Your booking will be confirmed only after our team contacts you and accepts the event.<br />
          If the event is not accepted, the booking will be considered cancelled.
        </p>

        <button style={styles.button} onClick={() => navigate("/booking")}>
          Book Another Event
        </button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#212121",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "40px 30px",
    borderRadius: 16,
    maxWidth: 420,
    width: "100%",
    textAlign: "center",
    boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
  },
  icon: {
    width: 60,
    height: 60,
    borderRadius: "50%",
    backgroundColor: "goldenrod",
    color: "#fff",
    fontSize: 36,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
  },
  title: {
    color: "#000",
    marginBottom: 10,
  },
  text: {
    color: "#333",
    fontSize: 15,
    marginBottom: 15,
    lineHeight: 1.5,
  },
  note: {
    color: "#000",
    fontSize: 14,
    marginBottom: 25,
    lineHeight: 1.6,
    textAlign: "left",
  },
  button: {
    padding: "10px 18px",
    fontSize: 15,
    fontWeight: "bold",
    backgroundColor: "goldenrod",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },
};
