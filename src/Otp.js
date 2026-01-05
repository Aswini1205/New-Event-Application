import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Otp() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const phone = localStorage.getItem("userPhone");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:9090/api/otp/verify",
        null,
        { params: { phone, otp } }
      );

      if (res.data.success) {
        navigate("/account"); // new user → fill account page
      } else {
        alert("❌ Invalid OTP, try again!");
      }
    } catch (err) {
      alert("❌ Server error during OTP verification");
    }
  };

  return (
    <div style={{ marginTop: 100, textAlign: "center" }}>
      <h2>Enter OTP</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter OTP"
          required
          style={{ padding: 10, marginBottom: 15 }}
        />
        <br />
        <button type="submit" style={{ padding: 10 }}>Verify OTP</button>
      </form>
    </div>
  );
}
