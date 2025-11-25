import React, { useEffect, useState } from "react";
import axios from "axios";

const IndustryAdmin = () => {
  const [industries, setIndustries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newIndustry, setNewIndustry] = useState({
    title: "",
    description: "",
    image: "",
    order: 0,
  });

  const [editIndustryId, setEditIndustryId] = useState(null);
  const [editIndustryData, setEditIndustryData] = useState({});

  // ---------------------------
  // IMAGE → BASE64
  // ---------------------------
  const handleImageToBase64 = (file, callback) => {
    const reader = new FileReader();
    reader.onloadend = () => callback(reader.result);
    reader.readAsDataURL(file);
  };

  // Fetch industries
  const fetchIndustries = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/industries/");
      setIndustries(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch industries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIndustries();
  }, []);

  // Add new industry
  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/industries/add",
        newIndustry
      );
      setIndustries([...industries, res.data.data]);
      setNewIndustry({ title: "", description: "", image: "", order: 0 });
    } catch (err) {
      console.error(err);
      alert("Failed to add industry");
    }
  };

  // Update
  const handleUpdate = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/industries/update/${id}`,
        editIndustryData
      );
      setIndustries(
        industries.map((ind) => (ind._id === id ? res.data.data : ind))
      );
      setEditIndustryId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update industry");
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this industry?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/industries/delete/${id}`);
      setIndustries(industries.filter((ind) => ind._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete industry");
    }
  };

  if (loading) return <p>Loading industries...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="industry-admin">
      <h2>Industry-Focused Services Admin</h2>

      {/* ---------------- ADD NEW INDUSTRY ---------------- */}
      <form onSubmit={handleAdd} style={{ marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Title"
          value={newIndustry.title}
          onChange={(e) =>
            setNewIndustry({ ...newIndustry, title: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={newIndustry.description}
          onChange={(e) =>
            setNewIndustry({ ...newIndustry, description: e.target.value })
          }
        />

        {/* IMAGE FILE SELECT */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            handleImageToBase64(e.target.files[0], (base64) =>
              setNewIndustry({ ...newIndustry, image: base64 })
            )
          }
        />

        {/* Preview */}
        {newIndustry.image && (
          <img src={newIndustry.image} alt="Preview" width="80" />
        )}

        <input
          type="number"
          placeholder="Order"
          value={newIndustry.order}
          onChange={(e) =>
            setNewIndustry({
              ...newIndustry,
              order: parseInt(e.target.value),
            })
          }
        />
        <button type="submit">Add Industry</button>
      </form>

      {/* ---------------- LIST ---------------- */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Order</th>
            <th>Title</th>
            <th>Description</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {industries.map((ind) => (
            <tr key={ind._id}>
              <td>{ind.order}</td>

              {/* TITLE */}
              <td>
                {editIndustryId === ind._id ? (
                  <input
                    type="text"
                    value={editIndustryData.title}
                    onChange={(e) =>
                      setEditIndustryData({
                        ...editIndustryData,
                        title: e.target.value,
                      })
                    }
                  />
                ) : (
                  ind.title
                )}
              </td>

              {/* DESCRIPTION */}
              <td>
                {editIndustryId === ind._id ? (
                  <input
                    type="text"
                    value={editIndustryData.description}
                    onChange={(e) =>
                      setEditIndustryData({
                        ...editIndustryData,
                        description: e.target.value,
                      })
                    }
                  />
                ) : (
                  ind.description
                )}
              </td>

              {/* IMAGE + UPDATE IMAGE */}
              <td>
                {ind.image && <img src={ind.image} alt={ind.title} width="50" />}

                {editIndustryId === ind._id && (
                  <>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageToBase64(e.target.files[0], (base64) =>
                          setEditIndustryData({
                            ...editIndustryData,
                            image: base64,
                          })
                        )
                      }
                    />

                    {editIndustryData.image && (
                      <img
                        src={editIndustryData.image}
                        alt="New Preview"
                        width="60"
                      />
                    )}
                  </>
                )}
              </td>

              {/* ACTIONS */}
              <td>
                {editIndustryId === ind._id ? (
                  <>
                    <button onClick={() => handleUpdate(ind._id)}>Save</button>
                    <button onClick={() => setEditIndustryId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditIndustryId(ind._id);
                        setEditIndustryData({
                          title: ind.title,
                          description: ind.description,
                          image: ind.image,
                          order: ind.order,
                        });
                      }}
                    >
                      Edit
                    </button>

                    <button onClick={() => handleDelete(ind._id)}>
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

export default IndustryAdmin;
