import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';


const Home = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  const fetchSections = async () => {
  try {
    console.log('Fetching solution approach data...');
    const solutionRes = await axios.get('http://localhost:5000/api/solution-approach');
    console.log('API Response:', solutionRes.data);
    
    // Map the API response to match what your component expects
    const allSections = [{
      id: 'solution-approach',
      title: solutionRes.data?.title || 'Solution Approach',
      description: solutionRes.data?.subtitle || '', // Using subtitle as description
      content: solutionRes.data?.description || '', // Using description as content
      imageUrl: solutionRes.data?.image || solutionRes.data?.backgroundImage || 'https://via.placeholder.com/600x400'
    }];
    
    console.log('Processed sections:', allSections);
    setSections(allSections);
  } catch (err) {
    console.error('Error details:', {
      message: err.message,
      response: err.response?.data,
      status: err.response?.status
    });
    setError(`Error: ${err.message}. Please check the console for more details.`);
  } finally {
    setLoading(false);
  }
};
    fetchSections();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="home-page">
      <div className="background-overlay">
        <header className="home-header">
          <div className="header-content">
            <h1>Welcome to Our Website</h1>
            <p>Discover our services and solutions</p>
            <div className="header-actions">
              <Link to="/admin" className="admin-link">Admin Panel</Link>
            </div>
          </div>
        </header>
      </div>

      <main className="sections-container">
        {sections.length > 0 ? (
          <div className="sections-grid">
            {sections.map((section) => (
              <div key={section.id} className="section-card">
                {section.imageUrl && (
                  <div 
                    className="section-image" 
                    style={{ backgroundImage: `url(${section.imageUrl})` }}
                  />
                )}
                <div className="section-content">
                  <h2>{section.title}</h2>
                  <p>{section.description}</p>
                  {section.content && (
                    <div 
                      className="section-html" 
                      dangerouslySetInnerHTML={{ __html: section.content }} 
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-sections">
            <p>No content available yet. Please add content from the admin panel.</p>
            <Link to="/admin" className="btn">Go to Admin Panel</Link>
          </div>
        )}
      </main>

      <footer className="home-footer">
        <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
      </footer>
    </div>

  );
};

export default Home;
