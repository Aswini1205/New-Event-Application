import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const sendOtp = async () => {
    if (!phone) {
      alert("Enter phone number");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:9090/api/otp/send?phone=${phone}`
      );

      // ❌ Existing user
      if (!res.data.success) {
        alert("This number is already registered. Please login.");
        navigate("/login");
        return;
      }

      // ✅ New user
      alert("OTP Sent ✅\nOTP: " + res.data.otp);
      localStorage.setItem("userPhone", phone);
      setOtpSent(true);
    } catch (err) {
      alert("Server error while sending OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await axios.post(
        `http://localhost:9090/api/otp/verify?phone=${phone}&otp=${otp}`
      );

      if (res.data.success) {
        alert("OTP Verified ✅");
        navigate("/my-account");
      } else {
        alert("Invalid OTP ❌");
      }
    } catch (err) {
      alert("OTP verification failed");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "80px auto",
        padding: "25px",
        borderRadius: "8px",
        backgroundColor: "white",
        boxShadow: "0 0 10px rgba(0,0,0,0.5)",
        textAlign: "center",
      }}
    >
      <h2 style={{ color: "black", marginBottom: "20px" }}>
        New User Registration
      </h2>

      {!otpSent ? (
        <>
          <input
            type="text"
            placeholder="Enter Phone Number"
            value={phone}
            maxLength={10}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "4px",
              border: "none",
              fontSize: "16px"
            }}
          />

          <button
            onClick={sendOtp}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#d4af37",
              color: "#141313ff",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            Send OTP
          </button>
        </>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "4px",
              border: "none",
              fontSize: "16px",
            }}
          />

          <button
            onClick={verifyOtp}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#d4af37",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            Verify OTP
          </button>
        </>
      )}
    </div>
  );
}
