import { useEffect, useState } from "react";
import axios from "axios";

export default function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingBooking, setEditingBooking] = useState(null);
  const [formData, setFormData] = useState({
    eventName: "",
    eventDate: "",
    noOfGuests: "",
    eventType: "",
    packageType: "",
    phone: "",
  });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:9090/api/bookings");
      setBookings(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Failed to load bookings");
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await axios.delete(`http://localhost:9090/api/bookings/${id}`);
      fetchBookings();
    } catch (err) {
      console.error(err);
      alert("Failed to delete booking");
    }
  };

  const handleEditClick = (booking) => {
    setEditingBooking(booking);
    setFormData({
      eventName: booking.eventName,
      eventDate: booking.eventDate,
      noOfGuests: booking.noOfGuests,
      eventType: booking.eventType,
      packageType: booking.packageType,
      phone: booking.phone || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" }); // scroll to top to show edit form
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:9090/api/bookings/${editingBooking.id}`, formData);
      setEditingBooking(null);
      setFormData({
        eventName: "",
        eventDate: "",
        noOfGuests: "",
        eventType: "",
        packageType: "",
        phone: "",
      });
      fetchBookings();
    } catch (err) {
      console.error(err);
      alert("Failed to update booking");
    }
  };

  if (loading) {
    return <h3 style={{ textAlign: "center", color: "#d4af37" }}>Loading...</h3>;
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>📋 All Bookings</h2>

      {/* Edit Form */}
      {editingBooking && (
        <div style={{ marginBottom: 30, padding: 20, backgroundColor: "#333", borderRadius: 12 }}>
          <h3 style={{ color: "#d4af37", marginBottom: 15 }}>Edit Booking ID: {editingBooking.id}</h3>
          <form style={{ display: "flex", flexDirection: "column", gap: 10 }} onSubmit={handleUpdate}>
            <input
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              placeholder="Event Name"
              required
            />
            <input
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              type="date"
              required
            />
            <input
              name="noOfGuests"
              value={formData.noOfGuests}
              onChange={handleChange}
              placeholder="Number of Guests"
              type="number"
              required
            />
            <input
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              placeholder="Event Type"
              required
            />
            <input
              name="packageType"
              value={formData.packageType}
              onChange={handleChange}
              placeholder="Package Type"
              required
            />
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
            />
            <div style={{ display: "flex", gap: 10 }}>
              <button type="submit" style={styles.updateButton}>Update</button>
              <button type="button" style={styles.cancelButton} onClick={() => setEditingBooking(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {bookings.length === 0 ? (
        <p style={styles.noData}>No bookings found</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
            
                <th style={styles.th}>Event Name</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Guests</th>
                <th style={styles.th}>Event Type</th>
                <th style={styles.th}>Package</th>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} style={styles.tr}>
                  
                  <td style={styles.td}>{b.eventName}</td>
                  <td style={styles.td}>{b.eventDate}</td>
                  <td style={styles.td}>{b.noOfGuests}</td>
                  <td style={styles.td}>{b.eventType}</td>
                  <td style={styles.td}>{b.packageType}</td>
                  <td style={styles.td}>{b.phone ?? "—"}</td>
                  <td style={styles.td}>
                    <button style={styles.editButton} onClick={() => handleEditClick(b)}>Edit</button>
                    <button style={styles.deleteButton} onClick={() => handleDelete(b.id)}>Delete</button>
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
    color: "#fff",
    fontFamily: "Arial, sans-serif",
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
  tr: {
    transition: "background 0.3s",
  },
  td: {
    padding: "12px 15px",
    borderBottom: "1px solid #ddd",
  },
  editButton: {
    padding: "5px 10px",
    marginRight: 5,
    backgroundColor: "orange",
    color: "#fff",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  deleteButton: {
    padding: "5px 10px",
    backgroundColor: "red",
    color: "#fff",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  updateButton: {
    padding: "8px 12px",
    backgroundColor: "goldenrod",
    color: "#fff",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    flex: 1,
  },
  cancelButton: {
    padding: "8px 12px",
    backgroundColor: "gray",
    color: "#fff",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    flex: 1,
  },
};
