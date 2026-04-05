import React, { useState } from "react";
import { transactionsData } from "../data/mockData";

const Transactions = ({ role }) => {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = transactionsData.filter((t) => {
    return (
      t.category.toLowerCase().includes(search.toLowerCase()) &&
      (typeFilter === "all" || t.type === typeFilter)
    );
  });

  return (
    <div className="p-6 space-y-4">
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search category..."
          className="border p-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border p-2"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {role === "admin" && (
        <button className="bg-blue-500 text-white px-3 py-1 rounded">
          Add Transaction
        </button>
      )}
      {filtered.length === 0 && (
  <p className="text-center mt-4">No transactions found</p>
)}

      <table className="w-full bg-white shadow">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((t) => (
            <tr key={t.id} className="text-center border-t">
              <td className="p-2">{t.date}</td>
              <td>₹ {t.amount}</td>
              <td>{t.category}</td>
              <td
                className={
                  t.type === "income" ? "text-green-600" : "text-red-600"
                }
              >
                {t.type}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Transactions;