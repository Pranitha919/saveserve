import { useEffect, useState } from "react";

function Dashboard() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("donations");
    if (saved) setDonations(JSON.parse(saved));
  }, []);

  const totalDonations = donations.length;

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-10">Admin Dashboard</h1>

        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-xl text-gray-500">Total Donations</h2>
          <p className="text-5xl font-bold text-green-600 mt-4">
            {totalDonations}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;