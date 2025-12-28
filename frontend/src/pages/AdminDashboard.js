import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
  axios
    .get("http://localhost:5000/api/admin/stats", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then((res) => setStats(res.data))
    .catch(() => alert("Unauthorized or not admin"));
}, []);


  if (!stats) return <h3>Loading admin dashboard...</h3>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      <div className="bg-white p-6 rounded shadow mb-6">
        <h3 className="text-lg font-semibold">
          Total Chats: {stats.totalChats}
        </h3>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-lg font-semibold mb-4">Recent Chats</h3>
        {stats.recentChats.map((chat) => (
          <div key={chat._id} className="border-b py-3">
            <p className="font-semibold">User:</p>
            <p>{chat.userMessage}</p>
            <p className="font-semibold mt-2">AI:</p>
            <p className="text-gray-700">{chat.aiReply}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
