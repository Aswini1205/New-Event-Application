import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Userlogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ Dummy users (email : password)
  const dummyUsers = {
    "Achu@gmail.com": "achu123"
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // ❌ Email not found
    if (!dummyUsers[email]) {
      alert("❌ Email not registered");
      return;
    }

    // ❌ Password wrong
    if (dummyUsers[email] !== password) {
      alert("❌ Incorrect password");
      return;
    }

    // ✅ Login success
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    alert("✅ UserLogin Successful");
    navigate("/dashboard"); // 👉 redirect to booking
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "80px auto",
        padding: "25px",
        border: "1px solid #ccc",
        borderRadius: "8px"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px",color : "white" }}>UserLogin</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "12px"
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#d4af37",
            color: "#fff",
            border: "none",
            cursor: "pointer"
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Userlogin;