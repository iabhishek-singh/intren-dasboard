// src/component/Dashboard.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import './dashboard.css';
function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/user")
      .then((res) => setUser(res.data))
      .catch((err) => console.error("Error fetching user data:", err));
  }, []);

  if (!user) return <p>Loading dashboard...</p>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>👋 Welcome, {user.name}</h2>
        <p><strong>Referral Code:</strong> {user.referralCode}</p>
        <p><strong>Total Donations Raised:</strong> <span className="donation">₹{user.totalDonations}</span></p>

        <h3>🎁 Rewards / Unlockables</h3>
        <ul className="rewards-list">
          <li>🎽 T-Shirt (₹1000)</li>
          <li>📜 Certificate (₹3000)</li>
          <li>💼 Internship Offer (₹5000)</li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;