"use client";
import { BarChart as BarIcon, PieChart as PieIcon, Download, FileText } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  Pie,
  PieChart as RePieChart,
  Cell
} from "recharts";

export default function AnalyticsReports() {
  const certificateData = [
    { month: "Jan", minted: 30, verified: 20 },
    { month: "Feb", minted: 45, verified: 35 },
    { month: "Mar", minted: 50, verified: 40 },
    { month: "Apr", minted: 25, verified: 18 },
    { month: "May", minted: 60, verified: 55 },
  ];

  const statusData = [
    { name: "Verified", value: 75 },
    { name: "Pending", value: 15 },
    { name: "Revoked", value: 10 },
  ];

  const COLORS = ["#4ade80", "#facc15", "#f87171"];

  return (
    <div className="ml-[400px] pt-[120px] px-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Analytics & Reports</h1>

      {/* Reports Actions */}
      <div className="flex flex-col md:flex-row md:justify-between mb-6 gap-4">
        <p className="text-gray-600 text-sm md:text-base">
          Generate and analyze certificates, students, and verification reports.
        </p>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow">
            <Download size={18} /> Export CSV
          </button>
          <button className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow">
            <FileText size={18} /> Export PDF
          </button>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <BarIcon size={18} /> Certificates Minted vs Verified
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <ReBarChart data={certificateData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="minted" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="verified" fill="#10b981" radius={[6, 6, 0, 0]} />
            </ReBarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <PieIcon size={18} /> Certificate Status Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <RePieChart>
              <Pie
                data={statusData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </RePieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
