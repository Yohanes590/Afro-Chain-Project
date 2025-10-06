"use client";
import { useState } from "react";
import { CheckCircle, XCircle, Clock, Search, FileDown } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

export default function CertificatesOverview() {
  // Example table data
  const [certificates] = useState([
    { tokenId: "1001", student: "Alice Johnson", school: "ABC High", grade: "10", date: "2025-01-15", status: "Verified" },
    { tokenId: "1002", student: "Mark Smith", school: "XYZ Academy", grade: "12", date: "2025-02-10", status: "Pending" },
    { tokenId: "1003", student: "John Doe", school: "Bright Future", grade: "11", date: "2025-02-22", status: "Revoked" },
    { tokenId: "1004", student: "Jane Lee", school: "ABC High", grade: "9", date: "2025-03-05", status: "Verified" },
  ]);

  const COLORS = ["#4ade80", "#facc15", "#f87171"];

  const pieData = [
    { name: "Verified", value: 2 },
    { name: "Pending", value: 1 },
    { name: "Revoked", value: 1 },
  ];

  const barData = [
    { month: "Jan", certificates: 40 },
    { month: "Feb", certificates: 55 },
    { month: "Mar", certificates: 20 },
    { month: "Apr", certificates: 75 },
  ];

  return (
    <div className="ml-[400px] pt-[120px] px-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Certificates Overview</h1>

      {/* Stats + Charts */}
      <div className="grid lg:grid-cols-3 gap-8 mb-10">
        {/* Pie Chart */}
        <div className="bg-white p-6 shadow rounded-2xl">
          <h2 className="font-semibold mb-4">Status Distribution</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-6 shadow rounded-2xl lg:col-span-2">
          <h2 className="font-semibold mb-4">Certificates Issued (Monthly)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="certificates" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center border rounded-lg px-3 py-2 bg-white shadow-sm">
          <Search size={18} className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search by student, school, or token ID..."
            className="outline-none w-64 text-sm"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          <FileDown size={18} /> Export CSV
        </button>
      </div>

      {/* Certificates Table */}
      <div className="bg-white shadow rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-6 py-3">Token ID</th>
              <th className="px-6 py-3">Student</th>
              <th className="px-6 py-3">School</th>
              <th className="px-6 py-3">Grade</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {certificates.map((cert, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3">{cert.tokenId}</td>
                <td className="px-6 py-3">{cert.student}</td>
                <td className="px-6 py-3">{cert.school}</td>
                <td className="px-6 py-3">{cert.grade}</td>
                <td className="px-6 py-3">{cert.date}</td>
                <td className="px-6 py-3">
                  {cert.status === "Verified" && <span className="flex items-center text-green-600"><CheckCircle size={16} className="mr-1" /> Verified</span>}
                  {cert.status === "Pending" && <span className="flex items-center text-yellow-500"><Clock size={16} className="mr-1" /> Pending</span>}
                  {cert.status === "Revoked" && <span className="flex items-center text-red-600"><XCircle size={16} className="mr-1" /> Revoked</span>}
                </td>
                <td className="px-6 py-3 flex gap-3">
                  <button className="text-blue-600 hover:underline text-sm">View</button>
                  <button className="text-green-600 hover:underline text-sm">Verify</button>
                  <button className="text-red-600 hover:underline text-sm">Revoke</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
