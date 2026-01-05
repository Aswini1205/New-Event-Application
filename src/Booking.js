import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Booking() {
  const navigate = useNavigate();
  const phone = localStorage.getItem("userPhone");

  // 🔐 Protect route
  useEffect(() => {
    if (!phone) {
      alert("Please login first");
      navigate("/login");
    }
  }, [phone, navigate]);

  const [formData, setFormData] = useState({
    phone: phone || "",
    eventName: "",
    eventDate: "",
    noOfGuests: 1,
    eventType: "",
    packageType: "",
    specialRequests: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.eventName ||
      !formData.eventDate ||
      !formData.eventType ||
      !formData.packageType
    ) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:9090/api/bookings", formData);
      alert("✅ Booking successful!");
      navigate("/success");
    } catch (err) {
      alert(
        "❌ Booking failed: " +
          (err.response?.data?.message || err.message)
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Booking Page</h1>
        <p style={styles.subtitle}>Book Your Slot</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div>
            <label style={styles.label}>Event Name</label>
            <input
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div>
            <label style={styles.label}>Event Date</label>
            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div>
            <label style={styles.label}>Number of Guests</label>
            <input
              type="number"
              min="1"
              name="noOfGuests"
              value={formData.noOfGuests}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div>
            <label style={styles.label}>Event Type</label>
            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              required
              style={styles.select}
            >
              <option value="">Select Event</option>
              
              <option value="Engagement Function">Engagement Function</option>
              <option value="Mehendi Function">Mehendi Function</option>
              <option value="Haldi ceremony">Haldi Ceremony</option>
              <option value="Reception">Reception</option>
              <option value="Marriage">Marriage</option>
              <option value="Wedding Day">Wedding Day</option>
              <option value="Birthday Parties">Birthday Parties</option>
              <option value="Anniversaries">Anniversaries</option>
              <option value="Private Gatherings">Private Gatherings</option>
              <option value="Baby Shower">Baby Shower</option>
              <option value="Gender Reveal">Gender Reveal</option>
              <option value="Cultural Festival">Cultural Festival</option>
              <option value="Religious Festival">Religious Festival</option>
              <option value="Corporate Events">Corporate Events</option>
              <option value="DJ & Music">DJ & Music</option>

            </select>
          </div>

          <div>
            <label style={styles.label}>Package Type</label>
            <select
              name="packageType"
              value={formData.packageType}
              onChange={handleChange}
              required
              style={styles.select}
            >
              <option value="">Select Package</option>
              <option value="Elite">Elite Package</option>
              <option value="Gold">Gold Package</option>
              <option value="Silver">silver Package</option>
              <option value="Premier">Premier Package</option>
              <option value="Classic">Classic Package</option>
            </select>
          </div>

          <div>
            <label style={styles.label}>Special Requests</label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              rows="2"
              style={styles.textarea}
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Booking..." : "Book Now"}
          </button>
        </form>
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
    width: "100%",
    maxWidth: 620,
    padding: 24,
    borderRadius: 14,
    backgroundColor: "white",
    boxShadow: "0 0 15px rgba(0,0,0,0.6)",
  },
  title: {
    textAlign: "center",
    color: "goldenrod",
    marginBottom: 4,
  },
  subtitle: {
    textAlign: "center",
    color: "#ccc",
    marginBottom: 18,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  label: {
    color: "black",
    fontWeight: "bold",
    marginBottom: 4,
    display: "block",
  },

  /* ✅ WHITE FORM FIELDS */
  input: {
    width: "100%",
    padding: 8,
    borderRadius: 8,
    border: "1px solid #ccc",
    backgroundColor: "#ffffff",
    color: "#000000",
    fontSize: 14,
  },
  select: {
    width: "100%",
    padding: 8,
    borderRadius: 8,
    border: "1px solid #ccc",
    backgroundColor: "#ffffff",
    color: "#000000",
    fontSize: 14,
  },
  textarea: {
    width: "100%",
    padding: 8,
    borderRadius: 8,
    border: "1px solid #ccc",
    backgroundColor: "#ffffff",
    color: "#000000",
    fontSize: 14,
  },

  button: {
    marginTop: 6,
    padding: 10,
    backgroundColor: "goldenrod",
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },
};
