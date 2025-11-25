import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Service2Page = () => {
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSolution = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/solution-section");
        setSolution(res.data);
      } catch (err) {
        console.error("Error fetching solution section:", err);
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchSolution();
  }, []);

  if (loading) {
    return (
      <div className="solution_section mb-50">
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="solution_section mb-50">
        <p>{error}</p>
      </div>
    );
  }

  if (!solution) {
    return (
      <div className="solution_section mb-50">
        <p>No data found</p>
      </div>
    );
  }

  return (
    <div className="solution_section mb-50">
      <div className="container-fluid one pl--95">
        <div className="row align-items-center">
          <div className="col-sm-4">
            <div className="solution_sec_img">
              <img
                src={solution.image || "/assets/img/default-solution.svg"}
                alt={solution.title || "Solution Image"}
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>
          <div className="col-sm-8">
            <div className="solution_sec_contant">
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service2Page;
