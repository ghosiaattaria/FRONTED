import React from "react";

function Dashboard({ userName, onLogout }) {
  return (
    <div className="auth-card dashboard-card">
      <div className="auth-header">
        <h2>Welcome back, {userName}!</h2>
        <p>Your secure dashboard is ready. Continue managing your space with confidence.</p>
      </div>
      <div className="dashboard-info">
        <div className="info-box">
          <h3>Fast access</h3>
          <p>Keep your session active until you log out, and enjoy a premium experience every time.</p>
        </div>
        <div className="info-box">
          <h3>Smart security</h3>
          <p>All your credentials are stored locally on your browser for instant access.</p>
        </div>
      </div>
      <button className="btn btn-secondary" type="button" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
