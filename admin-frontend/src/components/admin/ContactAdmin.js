import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/contact";

const ContactAdmin = () => {
  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    companyName: "",
    consultingArea: "",
    message: "",
    consent: false
  });

  // Fetch All Contacts
  const fetchContacts = async () => {
    try {
      const res = await axios.get(API_URL);
      setContacts(res.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Delete Contact
  const deleteContact = async (id) => {
    if (!window.confirm("Are you sure you want to delete this?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchContacts();
    } catch (err) {
      console.error("Delete Error:", err);
    }
  };

  // Start Editing
  const startEdit = (contact) => {
    setEditingId(contact._id);
    setFormData(contact);
  };

  // Update Contact
  const updateContact = async () => {
    try {
      await axios.put(`${API_URL}/${editingId}`, formData);
      setEditingId(null);
      fetchContacts();
    } catch (err) {
      console.error("Update Error:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📩 Contact Form Submissions</h2>

      {/* TABLE */}
      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Consulting Area</th>
            <th>Message</th>
            <th>Consent</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((c) => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.companyName}</td>
              <td>{c.consultingArea}</td>
              <td>{c.message}</td>
              <td>{c.consent ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => startEdit(c)}>Edit</button>
                <button
                  onClick={() => deleteContact(c._id)}
                  style={{ marginLeft: "10px", color: "red" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* EDIT FORM */}
      {editingId && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid gray",
            borderRadius: "5px",
          }}
        >
          <h3>Edit Contact</h3>

          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <br /><br />

          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <br /><br />

          <input
            type="text"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={(e) =>
              setFormData({ ...formData, companyName: e.target.value })
            }
          />
          <br /><br />

          <input
            type="text"
            placeholder="Consulting Area"
            value={formData.consultingArea}
            onChange={(e) =>
              setFormData({ ...formData, consultingArea: e.target.value })
            }
          />
          <br /><br />

          <textarea
            placeholder="Message"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
          <br /><br />

          <label>
            <input
              type="checkbox"
              checked={formData.consent}
              onChange={(e) =>
                setFormData({ ...formData, consent: e.target.checked })
              }
            />
            User Consent
          </label>

          <br /><br />

          <button onClick={updateContact} style={{ background: "green", color: "#fff" }}>
            Update
          </button>

          <button
            onClick={() => setEditingId(null)}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default ContactAdmin;
