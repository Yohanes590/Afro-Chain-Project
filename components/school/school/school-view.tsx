"use client"
import { Award, User2, CheckCircle, Clock } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

export default function SchoolOverview() {
  // Example stats (replace with real data later)
  const stats = [
    { title: "Total Students", value: 120, icon: <User2 size={24} className="text-white" />, color: "bg-blue-500" },
    { title: "Certificates Minted", value: 85, icon: <Award size={24} className="text-white" />, color: "bg-green-500" },
    { title: "Pending Certificates", value: 10, icon: <Clock size={24} className="text-white" />, color: "bg-yellow-500" },
    { title: "Verified NFTs", value: 75, icon: <CheckCircle size={24} className="text-white" />, color: "bg-purple-500" },
  ];

  // Chart Data
  const barData = [
    { name: "Jan", minted: 5, verified: 3 },
    { name: "Feb", minted: 8, verified: 6 },
    { name: "Mar", minted: 15, verified: 12 },
    { name: "Apr", minted: 20, verified: 18 },
    { name: "May", minted: 12, verified: 10 },
    { name: "Jun", minted: 25, verified: 22 },
  ];

  const pieData = [
    { name: "Minted", value: 85 },
    { name: "Pending", value: 10 },
    { name: "Verified", value: 75 },
  ];

  const COLORS = ["#22c55e", "#facc15", "#6366f1"];

  return (
    <div className="main-container ml-[400px] pt-[150px] px-6 bg-gray-50 min-h-screen">
      {/* Hero Greeting */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">
          Welcome, <span className="text-blue-600">ABC School</span> 👋
        </h1>
        <p className="text-gray-600 text-lg">Here's a quick overview of your school's activity.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-6 flex items-center gap-4 hover:scale-105 transition-transform duration-300"
          >
            <div className={`w-14 h-14 flex justify-center items-center rounded-xl ${stat.color}`}>
              {stat.icon}
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm">{stat.title}</span>
              <span className="text-2xl font-bold">{stat.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-12">
        {/* Bar Chart */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">Certificates Trend (Last 6 Months)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="minted" fill="#22c55e" radius={[8, 8, 0, 0]} />
              <Bar dataKey="verified" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">Certificates Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Action */}
      <div className="mt-12 flex justify-center">
        <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-2xl shadow hover:bg-blue-700 transition">
          Mint New Certificate
        </button>
      </div>
    </div>
  );
}
