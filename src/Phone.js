import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Phone() {
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Check if phone exists
      const res = await axios.get(`http://localhost:9090/auth/profile/${phone}`);
      if (res.data) {
        alert("This number is already registered. Please login.");
        navigate("/login"); // redirect existing users to login page
        return;
      }
    } catch (err) {
      // phone not found → proceed for new user
    }

    // Send OTP for new user
    await axios.post(`http://localhost:9090/api/otp/send?phone=${phone}`);
    localStorage.setItem("userPhone", phone);
    navigate("/otp");
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "center", marginTop: 100 }}>
      <h2>Enter Phone Number</h2>
      <input
        type="text"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone"
        required
        style={{ padding: 10, marginBottom: 15 }}
      />
      <br />
      <button type="submit" style={{ padding: 10 }}>Send OTP</button>
    </form>
  );
}
