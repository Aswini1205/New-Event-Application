import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const navigate = useNavigate();

  // Get phone from URL
  const params = new URLSearchParams(window.location.search);
  const phone = params.get("phone");

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const verifyOtp = async (e) => {
    e.preventDefault();

    if (!phone) {
      setMessage("Phone number missing. Please restart login.");
      return;
    }

    if (!otp) {
      setMessage("Please enter OTP");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:9090/api/otp/validate?phone=${phone}&otp=${otp}`,
        { method: "POST" }
      );

      const text = await response.text();

      if (text === "OTP Verified Successfully!") {
        localStorage.setItem("userphone", phone);
        alert("✅ OTP Verified Successfully!");
        navigate("/my-account");
      } else {
        setMessage(text);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Backend not reachable (port 9090)");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.getElementById("otp-input")?.focus();
  }, []);

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "80px auto",
        padding: "25px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        backgroundColor: "#1f1f1f",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "white",
        }}
      >
        Verify OTP
      </h2>

      <p style={{ color: "#ccc", marginBottom: "10px" }}>
        Phone: <b style={{ color: "#fff" }}>{phone}</b>
      </p>

      <form onSubmit={verifyOtp}>
        <input
          id="otp-input"
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          maxLength={6}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          required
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
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#d4af37",
            color: "#ede2e2ff",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          {loading ? "Verifying OTP..." : "Verify OTP"}
        </button>
      </form>

      {message && (
        <p
          style={{
            marginTop: "15px",
            color: "#ff4d4d",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
