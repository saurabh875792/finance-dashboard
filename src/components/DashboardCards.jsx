import React from "react";

const DashboardCard = ({ title, value, color }) => {
  return (
    <div className="bg-white p-4 shadow rounded hover:shadow-lg transition">
      <h2 className="text-gray-500 text-sm">{title}</h2>
      <p className={`text-2xl font-semibold mt-2 ${color}`}>
        ₹ {value}
      </p>
    </div>
  );
};

export default DashboardCard;