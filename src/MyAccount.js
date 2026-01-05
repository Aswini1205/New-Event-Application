import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Account() {
  const navigate = useNavigate();
  const phone = localStorage.getItem("userPhone");

  const [form, setForm] = useState({
    phone: phone || "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    address: "",
    city: "",
    pincode: "",
    country: "India",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (phone) {
      axios
        .get(`http://localhost:9090/auth/profile/${phone}`)
        .then((res) => setForm((prev) => ({ ...prev, ...res.data })))
        .catch((err) => console.log("No existing profile:", err));
    }
  }, [phone]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:9090/auth/register", form);
      alert("Profile saved successfully!");
      navigate("/booking");
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Something went wrong";
      alert("Error saving profile: " + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>My Account</h2>
        <p style={styles.subtitle}>Complete your profile details</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Phone (Read Only) */}
          <input
            value={form.phone}
            disabled
            style={{ ...styles.input, backgroundColor: "#f5f5f5", color: "#000" }}
          />

          <div style={styles.row}>
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="First Name"
              required
              style={styles.input}
            />
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              required
              style={styles.input}
            />
          </div>

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
            style={styles.input}
          />

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
            style={styles.input}
          />

          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            style={styles.input}
          />

          <div style={styles.row}>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="City"
              style={styles.input}
            />
            <input
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              placeholder="Pincode"
              style={styles.input}
            />
          </div>

          <input
            name="country"
            value={form.country}
            onChange={handleChange}
            placeholder="Country"
            style={styles.input}
          />

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Saving..." : "Save & Continue"}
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
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    padding: 25,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  },
  title: {
    color: "#000",
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    color: "#555",
    fontSize: 14,
    marginBottom: 20,
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  row: {
    display: "flex",
    gap: 10,
  },
  input: {
    flex: 1,
    padding: 10,
    fontSize: 14,
    borderRadius: 5,
    border: "1px solid #ccc",
    outline: "none",
    color: "#000",
    backgroundColor: "#fff",
  },
  button: {
    marginTop: 10,
    padding: 12,
    fontSize: 16,
    fontWeight: "bold",
    backgroundColor: "#d4af37",
    color: "#000",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};
