import React, { useEffect, useState } from "react";
import axios from "axios";

const FaqAdmin = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newFaq, setNewFaq] = useState({
    question: "",
    answer: "",
    order: 0,
  });

  const [editFaqId, setEditFaqId] = useState(null);
  const [editFaqData, setEditFaqData] = useState({});

  // Fetch all FAQs
  const fetchFaqs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/faqs/");
      setFaqs(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch FAQs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  // Add new FAQ
  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/faqs/add", newFaq);
      setFaqs([...faqs, res.data.data]);
      setNewFaq({ question: "", answer: "", order: 0 });
    } catch (err) {
      console.error(err);
      alert("Failed to add FAQ");
    }
  };

  // Update FAQ
  const handleUpdate = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/faqs/update/${id}`,
        editFaqData
      );
      setFaqs(faqs.map((f) => (f._id === id ? res.data.data : f)));
      setEditFaqId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update FAQ");
    }
  };

  // Delete FAQ
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/faqs/delete/${id}`);
      setFaqs(faqs.filter((f) => f._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete FAQ");
    }
  };

  if (loading) return <p>Loading FAQs...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="faq-admin">
      <h2>FAQ Section Admin</h2>

      {/* Add New FAQ */}
      <form onSubmit={handleAdd} style={{ marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Question"
          value={newFaq.question}
          onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Answer"
          value={newFaq.answer}
          onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Order"
          value={newFaq.order}
          onChange={(e) =>
            setNewFaq({ ...newFaq, order: parseInt(e.target.value) })
          }
        />
        <button type="submit">Add FAQ</button>
      </form>

      {/* FAQ List */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Order</th>
            <th>Question</th>
            <th>Answer</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {faqs.map((f) => (
            <tr key={f._id}>
              <td>{f.order}</td>
              <td>
                {editFaqId === f._id ? (
                  <input
                    type="text"
                    value={editFaqData.question}
                    onChange={(e) =>
                      setEditFaqData({ ...editFaqData, question: e.target.value })
                    }
                  />
                ) : (
                  f.question
                )}
              </td>
              <td>
                {editFaqId === f._id ? (
                  <input
                    type="text"
                    value={editFaqData.answer}
                    onChange={(e) =>
                      setEditFaqData({ ...editFaqData, answer: e.target.value })
                    }
                  />
                ) : (
                  f.answer
                )}
              </td>
              <td>
                {editFaqId === f._id ? (
                  <>
                    <button onClick={() => handleUpdate(f._id)}>Save</button>
                    <button onClick={() => setEditFaqId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditFaqId(f._id);
                        setEditFaqData({
                          question: f.question,
                          answer: f.answer,
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button onClick={() => handleDelete(f._id)}>Delete</button>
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

export default FaqAdmin;
