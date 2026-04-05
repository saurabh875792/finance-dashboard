import React from "react";
import RoleSwitcher from "./RoleSwitcher";

const Navbar = ({ setPage, role, setRole }) => {
  return (
    <div className="flex justify-between items-center p-4 bg-blue-600 text-white">
      <h1 className="text-xl font-bold">Finance Dashboard</h1>

      <div className="space-x-6">
        <button onClick={() => setPage("dashboard")} className="hover:underline">
          Dashboard
        </button>
        <button onClick={() => setPage("transactions")} className="hover:underline">
          Transactions
        </button>
        <button onClick={() => setPage("insights")} className="hover:underline">
          Insights
        </button>
      </div>

      <RoleSwitcher role={role} setRole={setRole} />
    </div>
  );
};

export default Navbar;