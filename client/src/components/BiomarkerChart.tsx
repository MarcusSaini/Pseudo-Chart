import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface ChartProps {
  name: string;
  value: string;
}

export const BiomarkerChart: React.FC<ChartProps> = ({ name, value }) => {
  // Simulate a small trend using current value (mocked data)
  const parsedValue = parseFloat(value);
  const chartData = [
    { name: 'T-3', value: parsedValue - 2 },
    { name: 'T-2', value: parsedValue - 1 },
    { name: 'T-1', value: parsedValue },
  ];

  return (
    <div className="mb-6 p-4 border rounded shadow bg-white">
      <h3 className="text-lg font-semibold mb-2">{name}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
