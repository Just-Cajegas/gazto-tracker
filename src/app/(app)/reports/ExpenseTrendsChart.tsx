"use client";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
  { month: 'Jan', expenses: 1200, income: 1800 },
  { month: 'Feb', expenses: 900, income: 2000 },
  { month: 'Mar', expenses: 1500, income: 2200 },
  { month: 'Apr', expenses: 1100, income: 2100 },
  { month: 'May', expenses: 1700, income: 2500 },
  { month: 'Jun', expenses: 1400, income: 2300 },
];

export default function ExpenseTrendsChart() {
  return (
    <div style={{ width: '100%', minWidth: 0, height: 260, minHeight: 260 }}>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="expenses" stroke="#6366f1" strokeWidth={2} name="Expenses" />
          <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} name="Income" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}