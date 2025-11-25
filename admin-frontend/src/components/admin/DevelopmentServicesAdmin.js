import React, { useEffect, useState } from "react";
import axios from "axios";

const DevelopmentServicesAdmin = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newService, setNewService] = useState({
    title: "",
    description: "",
    icon: "",
    order: 0,
  });

  const [editServiceId, setEditServiceId] = useState(null);
  const [editServiceData, setEditServiceData] = useState({});

  // Fetch services
  const fetchServices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/development-services/");
      setServices(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Add service
  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/development-services/add",
        newService
      );
      setServices([...services, res.data.data]);

      setNewService({ title: "", description: "", icon: "", order: 0 });
    } catch (err) {
      console.error(err);
      alert("Failed to add service");
    }
  };

  // Update service
  const handleUpdate = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/development-services/update/${id}`,
        editServiceData
      );

      setServices(
        services.map((s) => (s._id === id ? res.data.data : s))
      );
      setEditServiceId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update service");
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this service?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/development-services/delete/${id}`
      );
      setServices(services.filter((s) => s._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete service");
    }
  };

  if (loading) return <p>Loading services...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="development-services-admin">
      <h2>Laravel Development Services</h2>

      {/* Add New Service */}
      <form onSubmit={handleAdd} style={{ marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Title"
          value={newService.title}
          onChange={(e) =>
            setNewService({ ...newService, title: e.target.value })
          }
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={newService.description}
          onChange={(e) =>
            setNewService({ ...newService, description: e.target.value })
          }
          required
        />

        {/* IMAGE SELECT + AUTO URL */}
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Select Image..."
            value={newService.icon}
            readOnly
            style={{ width: "100%", marginBottom: "5px" }}
            onClick={() =>
              document.getElementById("newServiceIconFile").click()
            }
          />

          <input
            type="file"
            id="newServiceIconFile"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const url = URL.createObjectURL(file);
                setNewService({ ...newService, icon: url });
              }
            }}
          />

          {newService.icon && (
            <img
              src={newService.icon}
              alt="preview"
              style={{ width: 70, height: 70, marginTop: 5, borderRadius: 6 }}
            />
          )}
        </div>

        <input
          type="number"
          placeholder="Order"
          value={newService.order}
          onChange={(e) =>
            setNewService({ ...newService, order: parseInt(e.target.value) })
          }
        />

        <button type="submit">Add Service</button>
      </form>

      {/* Services Table */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Order</th>
            <th>Title</th>
            <th>Description</th>
            <th>Icon</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {services.map((service) => (
            <tr key={service._id}>
              <td>{service.order}</td>

              <td>
                {editServiceId === service._id ? (
                  <input
                    type="text"
                    value={editServiceData.title}
                    onChange={(e) =>
                      setEditServiceData({
                        ...editServiceData,
                        title: e.target.value,
                      })
                    }
                  />
                ) : (
                  service.title
                )}
              </td>

              <td>
                {editServiceId === service._id ? (
                  <input
                    type="text"
                    value={editServiceData.description}
                    onChange={(e) =>
                      setEditServiceData({
                        ...editServiceData,
                        description: e.target.value,
                      })
                    }
                  />
                ) : (
                  service.description
                )}
              </td>

              <td>
                {service.icon && (
                  <img src={service.icon} alt="icon" width="50" />
                )}
              </td>

              <td>
                {editServiceId === service._id ? (
                  <>
                    <button onClick={() => handleUpdate(service._id)}>
                      Save
                    </button>
                    <button onClick={() => setEditServiceId(null)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditServiceId(service._id);
                        setEditServiceData({
                          title: service.title,
                          description: service.description,
                        });
                      }}
                    >
                      Edit
                    </button>

                    <button onClick={() => handleDelete(service._id)}>
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DevelopmentServicesAdmin;
