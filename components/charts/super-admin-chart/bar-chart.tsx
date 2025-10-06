import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', grade10: 40, grade12: 30, bachelors: 20, masters: 10 },
  { name: 'Feb', grade10: 35, grade12: 25, bachelors: 15, masters: 8 },
  { name: 'Mar', grade10: 50, grade12: 45, bachelors: 30, masters: 12 },
  { name: 'Apr', grade10: 42, grade12: 38, bachelors: 22, masters: 14 },
  { name: 'May', grade10: 55, grade12: 40, bachelors: 25, masters: 16 },
  { name: 'Jun', grade10: 60, grade12: 50, bachelors: 35, masters: 18 },
  { name: 'Jul', grade10: 48, grade12: 35, bachelors: 28, masters: 12 },
  { name: 'Aug', grade10: 52, grade12: 42, bachelors: 30, masters: 15 },
  { name: 'Sep', grade10: 58, grade12: 48, bachelors: 33, masters: 17 },
  { name: 'Oct', grade10: 62, grade12: 50, bachelors: 38, masters: 20 },
  { name: 'Nov', grade10: 45, grade12: 38, bachelors: 25, masters: 14 },
  { name: 'Dec', grade10: 70, grade12: 55, bachelors: 40, masters: 22 },
];

const SchoolBarChart = () => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="grade10" stackId="a" fill="#1e40af" />
        <Bar dataKey="grade12" stackId="a" fill="#3b82f6" />
        <Bar dataKey="bachelors" stackId="a" fill="#60a5fa" />
        <Bar dataKey="masters" stackId="a" fill="#93c5fd" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default SchoolBarChart;
