import React from "react";

const RoleSwitcher = ({ role, setRole }) => {
  return (
    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
      className="text-black px-2 py-1 rounded"
    >
      <option value="viewer">Viewer</option>
      <option value="admin">Admin</option>
    </select>
  );
};

export default RoleSwitcher;