"use client";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function CertificatesUnique() {
  // Radial stats
  const stats = [
    { name: "Total Certificates", value: 800, max: 1000, color: "#8B5CF6" },
    { name: "Issued", value: 650, max: 800, color: "#10B981" },
    { name: "Pending", value: 150, max: 300, color: "#FBBF24" },
    { name: "Verified Students", value: 400, max: 500, color: "#3B82F6" },
  ];

  // Pie chart data
  const pieData = [
    { name: "Course Completion", value: 400 },
    { name: "Skill Certification", value: 250 },
    { name: "Achievement", value: 150 },
  ];
  const COLORS = ["#8B5CF6", "#10B981", "#FBBF24"];

  // Trend chart data
  const lineData = [
    { month: "Jan", Issued: 50, Pending: 20 },
    { month: "Feb", Issued: 80, Pending: 15 },
    { month: "Mar", Issued: 120, Pending: 30 },
    { month: "Apr", Issued: 160, Pending: 25 },
    { month: "May", Issued: 200, Pending: 40 },
  ];

  return (
    <div className="main-content pt-[150px] w-[75%] ml-[400px]">
      <h2 className="text-2xl font-bold mb-8">Certificates Dashboard</h2>

      {/* Top Radial Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg flex flex-col items-center">
            <div className="w-24 h-24 mb-4">
              <CircularProgressbar
                value={(stat.value / stat.max) * 100}
                text={`${stat.value}`}
                styles={buildStyles({
                  pathColor: stat.color,
                  textColor: "#111827",
                  trailColor: "#E5E7EB",
                })}
              />
            </div>
            <p className="text-gray-600 font-medium">{stat.name}</p>
          </div>
        ))}
      </div>

      {/* Bottom Charts Section */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Pie Chart */}
        <div className="w-full lg:w-1/3 h-80 bg-white rounded-2xl p-4 shadow-md">
          <h3 className="text-lg font-semibold mb-2">Certificate Type Distribution</h3>
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={70} label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Overlapping Line + Bar Chart */}
        <div className="w-full lg:w-2/3 h-80 bg-white rounded-2xl p-4 shadow-md">
          <h3 className="text-lg font-semibold mb-2">Issued vs Pending Trend</h3>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="Issued" stroke="#8B5CF6" strokeWidth={3} />
              <Line type="monotone" dataKey="Pending" stroke="#FBBF24" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
