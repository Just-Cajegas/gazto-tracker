"use client";
import { BarChart2 } from "lucide-react";
import dynamic from "next/dynamic";

const ExpenseTrendsChart = dynamic(() => import("./ExpenseTrendsChart"), { ssr: false });

export default function ReportsView() {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
      <div className="flex items-center gap-2 mb-4">
        <BarChart2 className="text-indigo-500" size={22} />
        <h1 className="text-xl font-bold">Reports</h1>
      </div>
      <p className="text-gray-600 mb-6">
        Visualize your spending, income, and trends.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-indigo-50 rounded-lg shadow p-4 flex flex-col items-center">
          <span className="text-2xl font-bold text-indigo-600">₱2,500</span>
          <span className="text-xs text-gray-500">Total Expenses (This Month)</span>
        </div>
        <div className="bg-green-50 rounded-lg shadow p-4 flex flex-col items-center">
          <span className="text-2xl font-bold text-green-600">₱3,200</span>
          <span className="text-xs text-gray-500">Total Income (This Month)</span>
        </div>
      </div>
      <div className="mb-8 shadow rounded-xl bg-white p-4">
        <h2 className="text-base font-semibold mb-2 text-gray-700 flex items-center gap-2">
          <BarChart2 size={16} className="text-indigo-400" /> Expense & Income Trends
        </h2>
        <ExpenseTrendsChart />
      </div>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-lg shadow p-4 flex flex-col items-center">
          <span className="text-lg font-bold text-indigo-600">₱700</span>
          <span className="text-xs text-gray-500">Net Savings (This Month)</span>
        </div>
        <div className="bg-white border rounded-lg shadow p-4 flex flex-col items-center">
          <span className="text-lg font-bold text-yellow-500">28%</span>
          <span className="text-xs text-gray-500">Expense/Income Ratio</span>
        </div>
      </div>
    </div>
  );
}
