import { useState, useEffect } from "react";
import axios from "axios";

function AddService() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [services, setServices] = useState([]);
  const [editingService, setEditingService] = useState(null);

  useEffect(() => { fetchServices(); }, []);

  const fetchServices = async () => {
    try {
      const res = await axios.get("http://localhost:9090/api/services");
      setServices(res.data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    if (image) formData.append("image", image);

    try {
      if (editingService) {
        // Editing
        await axios.put(`http://localhost:9090/api/services/${editingService.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setEditingService(null);
      } else {
        // Adding
        await axios.post("http://localhost:9090/api/services", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      setName(""); setCategory(""); setImage(null);
      fetchServices();
    } catch (err) { console.error(err); alert("Error saving service"); }
  };

  const handleEditClick = (service) => {
    setEditingService(service);
    setName(service.name);
    setCategory(service.category);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    try { await axios.delete(`http://localhost:9090/api/services/${id}`); fetchServices(); }
    catch (err) { console.error(err); alert("Error deleting service"); }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "50px auto", color: "goldenrod" }}>
      <h3>{editingService ? "Edit Service" : "Add New Service"}</h3>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "30px" }}>
        <input type="text" placeholder="Service Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="text" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit" style={{ backgroundColor: "goldenrod", color: "white", padding: "8px", cursor: "pointer" }}>
          {editingService ? "Update Service" : "Add Service"}
        </button>
      </form>

      <h3>Existing Services</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {services.map((service) => (
          <div key={service.id} className="card" style={{ width: "14rem" }}>
            <img src={`http://localhost:9090/uploads/${service.imageName}`} className="card-img-top" alt={service.name} />
            <div className="card-body">
              <h5 style={{ textAlign: "center" }}>{service.name}</h5>
              <p style={{ textAlign: "center" }}>{service.category}</p>
              <div style={{ display: "flex", justifyContent: "space-around", marginTop: "10px" }}>
                <button onClick={() => handleEditClick(service)} style={{ backgroundColor: "orange", color: "white", padding: "5px 8px", cursor: "pointer" }}>Edit</button>
                <button onClick={() => handleDelete(service.id)} style={{ backgroundColor: "red", color: "white", padding: "5px 8px", cursor: "pointer" }}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AddService;
