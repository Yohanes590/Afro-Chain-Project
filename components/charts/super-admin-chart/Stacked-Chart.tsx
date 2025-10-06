import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', students: 120, teachers: 15, revenue: 5000 },
  { name: 'Feb', students: 180, teachers: 18, revenue: 6500 },
  { name: 'Mar', students: 220, teachers: 20, revenue: 7200 },
  { name: 'Apr', students: 200, teachers: 22, revenue: 6900 },
  { name: 'May', students: 260, teachers: 25, revenue: 8100 },
  { name: 'Jun', students: 300, teachers: 28, revenue: 9500 },
  { name: 'Jul', students: 280, teachers: 30, revenue: 9000 },
];

export default function SchoolStatsChart ()  {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <AreaChart
        data={data}
        margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="students" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
        <Area type="monotone" dataKey="teachers" stroke="#1e40af" fill="#1e40af" fillOpacity={0.4} />
        <Area type="monotone" dataKey="revenue" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.4} />
      </AreaChart>
    </ResponsiveContainer>
  );
};
