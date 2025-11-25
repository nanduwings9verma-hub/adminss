import React, { useState, useEffect } from "react";
import axios from "axios";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove
} from "@dnd-kit/sortable";

import { SortableItem } from "./SortableItem";

const AwardsAccreditationAdmin = () => {
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    images: []
  });

  const [newImage, setNewImage] = useState({ url: "", alt: "" });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const sensors = useSensors(useSensor(PointerSensor));

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/awards-accreditation")
      .then((res) => {
        if (res.data) {
          // Add missing id if not present
          const arr = res.data.images.map((img) => ({
            ...img,
            id: img.id || Date.now().toString() + Math.random()
          }));

          setFormData({ ...res.data, images: arr });
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Image drag reorder
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = formData.images.findIndex((x) => x.id === active.id);
      const newIndex = formData.images.findIndex((x) => x.id === over.id);

      const sorted = arrayMove(formData.images, oldIndex, newIndex);

      setFormData({ ...formData, images: sorted });
    }
  };

  // Input change
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Handle new image file select
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageURL = URL.createObjectURL(file);

    setNewImage({
      url: imageURL,
      alt: file.name
    });
  };

  const addImage = () => {
    if (!newImage.url) return;

    const id = Date.now().toString();

    setFormData({
      ...formData,
      images: [...formData.images, { ...newImage, id }]
    });

    setNewImage({ url: "", alt: "" });
  };

  const removeImage = (index) => {
    const updated = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("Updating...");
    axios
      .post("http://localhost:5000/api/awards-accreditation/update", formData)
      .then((res) => setMessage(res.data.message))
      .catch(() => setMessage("Error updating"));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <h2>Awards & Accreditation</h2>
      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <input
          type="text"
          name="subtitle"
          placeholder="Subtitle"
          value={formData.subtitle}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 20 }}
        />

        <h3>Images (Drag to Reorder)</h3>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext
            items={formData.images.map((img) => img.id)}
            strategy={verticalListSortingStrategy}
          >
            {formData.images.map((img, index) => (
              <SortableItem key={img.id} id={img.id}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 10,
                    padding: 10,
                    border: "1px solid #ccc",
                    borderRadius: 6
                  }}
                >
                  <img
                    src={img.url}
                    alt=""
                    style={{ width: 70, height: 70, objectFit: "cover", borderRadius: 6 }}
                  />

                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0 }}>{img.alt}</p>
                  </div>

                  <button onClick={() => removeImage(index)} type="button">
                    Remove
                  </button>
                </div>
              </SortableItem>
            ))}
          </SortableContext>
        </DndContext>

        <h4>Add New Image</h4>

        {/* FILE SELECT CLICK AREA */}
        <div
          onClick={() => document.getElementById("filePicker").click()}
          style={{
            border: "2px dashed #888",
            padding: 20,
            borderRadius: 8,
            textAlign: "center",
            cursor: "pointer",
            background: "#f8f8f8",
            marginBottom: 10
          }}
        >
          {newImage.url ? (
            <img src={newImage.url} alt="" style={{ width: 100, borderRadius: 6 }} />
          ) : (
            <p>Click to upload image</p>
          )}
        </div>

        <input
          id="filePicker"
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFileSelect}
        />

        <input
          type="text"
          name="alt"
          placeholder="Alt text"
          value={newImage.alt}
          onChange={(e) => setNewImage({ ...newImage, alt: e.target.value })}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <button type="button" onClick={addImage}>
          Add Image
        </button>

        <br />
        <button type="submit" style={{ marginTop: 20 }}>
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default AwardsAccreditationAdmin;
