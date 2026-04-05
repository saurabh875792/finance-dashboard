import React, { useState } from "react";
import Navbar from "./components/Navbar";
import './App.css'

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";

function App() {
  const [page, setPage] = useState("dashboard");
  const [role, setRole] = useState("viewer");

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar setPage={setPage} role={role} setRole={setRole} />

      {page === "dashboard" && <Dashboard />}
      {page === "transactions" && <Transactions role={role} />}
      {page === "insights" && <Insights />}
    </div>
  );
}

export default App;