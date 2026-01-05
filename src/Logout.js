import React, { useEffect } from "react";

export default function Logout() {
  useEffect(() => {
    localStorage.removeItem("userId");
    window.location.href = "/";
  }, []);
  return <div>Logging out...</div>;
}
