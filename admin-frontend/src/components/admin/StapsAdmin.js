import React, { useEffect, useState } from "react";
import axios from "axios";

const StapsAdmin = () => {
  const [staps, setStaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newStap, setNewStap] = useState({
    stepNumber: 1,
    title: "",
    description: "",
    icon: "",
  });

  const [editStapId, setEditStapId] = useState(null);
  const [editStapData, setEditStapData] = useState({});

  const fetchStaps = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/staps/");
      setStaps(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch steps");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaps();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/staps/add",
        newStap
      );
      setStaps([...staps, res.data.data]);
      setNewStap({ stepNumber: 1, title: "", description: "", icon: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to add step");
    }
  };

  const handleUpdate = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/staps/update/${id}`,
        editStapData
      );
      setStaps(staps.map((s) => (s._id === id ? res.data.data : s)));
      setEditStapId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update step");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this step?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/staps/delete/${id}`);
      setStaps(staps.filter((s) => s._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete step");
    }
  };

  if (loading) return <p>Loading steps...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="staps-admin">
      <h2>Staps Section Admin</h2>

      {/* Add New Step */}
      <form onSubmit={handleAdd} style={{ marginBottom: "30px" }}>
        <input
          type="number"
          placeholder="Step Number"
          value={newStap.stepNumber}
          onChange={(e) =>
            setNewStap({ ...newStap, stepNumber: parseInt(e.target.value) })
          }
          required
        />

        <input
          type="text"
          placeholder="Title"
          value={newStap.title}
          onChange={(e) => setNewStap({ ...newStap, title: e.target.value })}
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={newStap.description}
          onChange={(e) =>
            setNewStap({ ...newStap, description: e.target.value })
          }
          required
        />

        {/* IMAGE SELECT + PREVIEW */}
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Select Image..."
            value={newStap.icon}
            readOnly
            style={{ width: "100%", marginBottom: "5px" }}
            onClick={() => document.getElementById("newStapIconFile").click()}
          />

          <input
            type="file"
            id="newStapIconFile"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const url = URL.createObjectURL(file);
                setNewStap({ ...newStap, icon: url });
              }
            }}
          />

          {newStap.icon && (
            <img
              src={newStap.icon}
              alt="preview"
              style={{
                width: 70,
                height: 70,
                marginTop: 5,
                borderRadius: 6,
                objectFit: "cover",
              }}
            />
          )}
        </div>

        <button type="submit">Add Step</button>
      </form>

      {/* Steps List */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Step #</th>
            <th>Title</th>
            <th>Description</th>
            <th>Icon</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {staps.map((stap) => (
            <tr key={stap._id}>
              <td>{stap.stepNumber}</td>

              <td>
                {editStapId === stap._id ? (
                  <input
                    type="text"
                    value={editStapData.title}
                    onChange={(e) =>
                      setEditStapData({
                        ...editStapData,
                        title: e.target.value,
                      })
                    }
                  />
                ) : (
                  stap.title
                )}
              </td>

              <td>
                {editStapId === stap._id ? (
                  <input
                    type="text"
                    value={editStapData.description}
                    onChange={(e) =>
                      setEditStapData({
                        ...editStapData,
                        description: e.target.value,
                      })
                    }
                  />
                ) : (
                  stap.description
                )}
              </td>

              <td>
                {stap.icon && (
                  <img
                    src={stap.icon}
                    alt={stap.title}
                    width="50"
                    style={{ borderRadius: 6 }}
                  />
                )}
              </td>

              <td>
                {editStapId === stap._id ? (
                  <>
                    <button onClick={() => handleUpdate(stap._id)}>Save</button>
                    <button onClick={() => setEditStapId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditStapId(stap._id);
                        setEditStapData({
                          title: stap.title,
                          description: stap.description,
                          icon: stap.icon,
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button onClick={() => handleDelete(stap._id)}>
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

export default StapsAdmin;
