import React, { useEffect, useState } from "react";
import axios from "axios";

function MyAccountList() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    phone: "",
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    country: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:9090/api/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
      alert("Failed to load users");
    }
  };

  const handleEditClick = (user) => {
    setEditingUser(user);
    setFormData({
      phone: user.phone || "",
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
      address: user.address || "",
      city: user.city || "",
      pincode: user.pincode || "",
      country: user.country || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:9090/api/users/${editingUser.id}`, formData);
      setEditingUser(null);
      setFormData({
        phone: "",
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        city: "",
        pincode: "",
        country: "",
      });
      fetchUsers();
    } catch (err) {
      console.error("Error updating user:", err);
      alert("Failed to update user");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`http://localhost:9090/api/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Failed to delete user");
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>👥 My Account List</h2>

      {/* Edit Form */}
      {editingUser && (
        <div style={{ marginBottom: 30, padding: 20, backgroundColor: "#333", borderRadius: 12 }}>
          <h3 style={{ color: "#d4af37", marginBottom: 15 }}>Edit User ID: {editingUser.id}</h3>
          <form style={{ display: "flex", flexDirection: "column", gap: 10 }} onSubmit={handleUpdate}>
            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" required />
            <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" required />
            <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" required />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
            <input name="address" value={formData.address} onChange={handleChange} placeholder="Address" />
            <input name="city" value={formData.city} onChange={handleChange} placeholder="City" />
            <input name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Pincode" />
            <input name="country" value={formData.country} onChange={handleChange} placeholder="Country" />
            <div style={{ display: "flex", gap: 10 }}>
              <button type="submit" style={styles.updateButton}>Update</button>
              <button type="button" style={styles.cancelButton} onClick={() => setEditingUser(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {users.length === 0 ? (
        <p style={styles.noData}>No users found</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>First Name</th>
                <th style={styles.th}>Last Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>City</th>
                <th style={styles.th}>Country</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={styles.tr}>
                  <td style={styles.td}>{u.phone ?? "—"}</td>
                  <td style={styles.td}>{u.firstName}</td>
                  <td style={styles.td}>{u.lastName}</td>
                  <td style={styles.td}>{u.email}</td>
                  <td style={styles.td}>{u.city}</td>
                  <td style={styles.td}>{u.country}</td>
                  <td style={styles.td}>
                    <button style={styles.editButton} onClick={() => handleEditClick(u)}>Edit</button>
                    <button style={styles.deleteButton} onClick={() => handleDelete(u.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 20px",
    backgroundColor: "#212121",
    fontFamily: "Arial, sans-serif",
    color: "#fff",
  },
  heading: {
    textAlign: "center",
    color: "#d4af37",
    fontSize: 28,
    marginBottom: 30,
  },
  noData: {
    textAlign: "center",
    color: "red",
    fontWeight: "bold",
  },
  tableWrapper: {
    overflowX: "auto",
    borderRadius: 12,
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#ffffff",
    color: "#000000",
    minWidth: "600px",
  },
  th: {
    padding: "12px 15px",
    borderBottom: "2px solid #ddd",
    backgroundColor: "#d4af37",
    color: "#000",
    textAlign: "left",
    fontWeight: "bold",
  },
  tr: { transition: "background 0.3s" },
  td: { padding: "12px 15px", borderBottom: "1px solid #ddd" },
  editButton: { padding: "5px 10px", marginRight: 5, backgroundColor: "orange", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer" },
  deleteButton: { padding: "5px 10px", backgroundColor: "red", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer" },
  updateButton: { padding: "8px 12px", backgroundColor: "goldenrod", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer", flex: 1 },
  cancelButton: { padding: "8px 12px", backgroundColor: "gray", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer", flex: 1 },
};

export default MyAccountList;
