import React from "react";
import { transactionsData } from "../data/mockData";

const Insights = () => {
  const expenses = transactionsData.filter((t) => t.type === "expense");

  const totalExpense = expenses.reduce((acc, t) => acc + t.amount, 0);

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  let highestCategory = "";
  let max = 0;

  for (let key in categoryMap) {
    if (categoryMap[key] > max) {
      max = categoryMap[key];
      highestCategory = key;
    }
  }

  return (
    <div className="p-6 space-y-4">
      <div className="bg-white p-4 shadow rounded">
        <h2>Highest Spending Category</h2>
        <p className="text-xl font-semibold mt-2">{highestCategory}</p>
      </div>

      <div className="bg-white p-4 shadow rounded">
        <h2>Total Expenses</h2>
        <p className="text-xl font-semibold mt-2">₹ {totalExpense}</p>
      </div>
    </div>
  );
};

export default Insights;