"use client";
import { useState } from "react";
import { Search, CheckCircle2, Clock3, XCircle, BarChart3, FileDown } from "lucide-react";

export default function Verifications() {
  const [logs] = useState([
    { id: "0.0.345", employer: "Tech Corp", student: "Alice Smith", status: "Verified", date: "2025-10-04" },
    { id: "0.0.678", employer: "EduChain Labs", student: "Bob Lee", status: "Pending", date: "2025-10-03" },
    { id: "0.0.910", employer: "HealthOrg", student: "Chris Evans", status: "Failed", date: "2025-10-01" },
  ]);

  return (
    <div className="ml-[400px] pt-[120px] px-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Employer Verifications</h1>

      {/* Actions + Search */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-6">
        <div className="flex items-center border rounded-lg px-3 py-2 bg-white shadow-sm w-full md:w-1/3">
          <Search size={18} className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search by employer, student, or token ID..."
            className="outline-none w-full text-sm"
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow">
            <BarChart3 size={18} /> Analytics
          </button>
          <button className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow">
            <FileDown size={18} /> Export CSV
          </button>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white shadow rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-6 py-3">Token ID</th>
              <th className="px-6 py-3">Employer</th>
              <th className="px-6 py-3">Student</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={i} className="border-b hover:bg-gray-50 transition duration-200">
                <td className="px-6 py-4 font-medium">{log.id}</td>
                <td className="px-6 py-4">{log.employer}</td>
                <td className="px-6 py-4">{log.student}</td>
                <td className="px-6 py-4">{log.date}</td>
                <td className="px-6 py-4">
                  {log.status === "Verified" && (
                    <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full flex items-center gap-1 w-fit">
                      <CheckCircle2 size={14} /> Verified
                    </span>
                  )}
                  {log.status === "Pending" && (
                    <span className="px-3 py-1 text-xs font-semibold bg-yellow-100 text-yellow-700 rounded-full flex items-center gap-1 w-fit">
                      <Clock3 size={14} /> Pending
                    </span>
                  )}
                  {log.status === "Failed" && (
                    <span className="px-3 py-1 text-xs font-semibold bg-red-100 text-red-700 rounded-full flex items-center gap-1 w-fit">
                      <XCircle size={14} /> Failed
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
