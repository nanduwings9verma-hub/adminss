import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const SolutionApproach = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/solution-approach');
        setData(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!data) return <div className="no-data">No data available</div>;

  return (
    <div className="solution-approach-page">
      <div 
        className="page-header"
        style={{
          backgroundImage: data.backgroundImage ? `url(${data.backgroundImage})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <div className="header-overlay">
          <h1>{data.title || 'Solution Approach'}</h1>
          <p className="subtitle">{data.subtitle || 'Our approach to solving problems'}</p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <div className="content" dangerouslySetInnerHTML={{ __html: data.description || '' }} />
        
        {data.image && (
          <div className="solution-image" style={{ margin: '2rem 0' }}>
            <img 
              src={data.image} 
              alt={data.title || 'Solution Approach'} 
              style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }}
            />
          </div>
        )}

        <div className="back-link" style={{ marginTop: '2rem' }}>
          <Link to="/" className="btn">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default SolutionApproach;
