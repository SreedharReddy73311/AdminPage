import React, { useState, useEffect } from 'react';
import './AdminPage.css';

const AdminPage = () => {
  const [folder, setFolder] = useState('contacts');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/admin/${folder}`)
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, [folder]);

  return (
    <div className="admin-cyber-container">
      {/* SIDEBAR NAVIGATION */}
      <aside className="cyber-sidebar">
        <div className="admin-logo">VIGASI<span>.admin</span></div>
        <nav className="nav-group">
          <button 
            onClick={() => setFolder('contacts')} 
            className={folder === 'contacts' ? 'nav-btn active' : 'nav-btn'}
          >
            📬 Contact Box
          </button>
          <button 
            onClick={() => setFolder('careers')} 
            className={folder === 'careers' ? 'nav-btn active' : 'nav-btn'}
          >
            📄 Career Apps
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="admin-viewport">
        <header className="viewport-header">
          <h1>Current <span>{folder.toUpperCase()}</span></h1>
          <p>Join the VIGASI intelligence revolution database.</p>
        </header>

        {loading ? (
          <div className="cyber-loader">Initializing Link...</div>
        ) : (
          <div className="admin-cards-grid">
            {data.length > 0 ? data.map((item, i) => (
              <div key={i} className="cyber-glass-card">
                <span className="card-tag">V-{100 + i}</span>
                <h3>{item.name || item.fullName}</h3>
                <p className="card-email">{item.email}</p>
                
                <div className="card-data-box">
                  {item.message || item.position || "No additional data recorded."}
                </div>

                <div className="card-footer">
                   <span className="timestamp">{new Date(item.createdAt).toLocaleDateString()}</span>
                   <button className="view-btn">View Details</button>
                </div>
              </div>
            )) : (
              <div className="empty-msg">No data found in {folder} collection.</div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPage;