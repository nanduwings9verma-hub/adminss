import React, { useEffect, useState } from "react";
import axios from "axios";


const SolutionApproachAdmin = () => {
  const [formData, setFormData] = useState({
    subtitle: "",
    title: "",
    description: "",
    image: "",
    backgroundImage: ""
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Fetch existing data
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/solution-approach")
      .then((res) => {
        if (res.data) setFormData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  // Handle text inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Convert image to base64
  const handleImageUpload = (file, fieldName) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        [fieldName]: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Updating...");

    axios
      .post("http://localhost:5000/api/solution-approach/update", formData)
      .then((res) => setMessage(res.data.message))
      .catch(() => setMessage("Error updating section"));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Update Solution Approach Section</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        {/* Subtitle */}
        <div style={{ marginBottom: "10px" }}>
          <label>Subtitle:</label>
          <input
            type="text"
            name="subtitle"
            value={formData.subtitle}
            onChange={handleChange}
            style={{ width: "100%" }}
          />
        </div>

        {/* Title */}
        <div style={{ marginBottom: "10px" }}>
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            style={{ width: "100%" }}
          />
        </div>

        {/* Description */}
        <div style={{ marginBottom: "10px" }}>
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            style={{ width: "100%" }}
          />
        </div>

        {/* MAIN IMAGE UPLOADER */}
        <div style={{ marginBottom: "15px" }}>
          <label>Main Image:</label>
          <div
            style={{
              border: "2px dashed #aaa",
              padding: "20px",
              textAlign: "center",
              cursor: "pointer",
              borderRadius: "8px",
              background: "#fafafa",
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleImageUpload(e.dataTransfer.files[0], "image");
            }}
            onClick={() => document.getElementById("mainImageInput").click()}
          >
            {formData.image ? (
              <img
                src={formData.image}
                alt="Main Preview"
                style={{ width: "150px", marginTop: "10px" }}
              />
            ) : (
              <p>Drag & drop main image OR click to upload</p>
            )}
          </div>

          <input
            id="mainImageInput"
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => handleImageUpload(e.target.files[0], "image")}
          />
        </div>

        {/* BACKGROUND IMAGE UPLOADER */}
        <div style={{ marginBottom: "15px" }}>
          <label>Background Image:</label>
          <div
            style={{
              border: "2px dashed #aaa",
              padding: "20px",
              textAlign: "center",
              cursor: "pointer",
              borderRadius: "8px",
              background: "#fafafa",
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleImageUpload(e.dataTransfer.files[0], "backgroundImage");
            }}
            onClick={() =>
              document.getElementById("bgImageInput").click()
            }
          >
            {formData.backgroundImage ? (
              <img
                src={formData.backgroundImage}
                alt="Background Preview"
                style={{ width: "150px", marginTop: "10px" }}
              />
            ) : (
              <p>Drag & drop background image OR click to upload</p>
            )}
          </div>

          <input
            id="bgImageInput"
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) =>
              handleImageUpload(e.target.files[0], "backgroundImage")
            }
          />
        </div>

        {/* Submit */}
        <button type="submit" style={{ padding: "10px 20px" }}>
          Update Section
        </button>
      </form>
    </div>
  );
};


export default SolutionApproachAdmin;
