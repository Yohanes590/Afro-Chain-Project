"use client"
import { useState } from "react";
import { User2, Award, Edit, Eye } from "lucide-react";

type Student = {
  id: number;
  name: string;
  wallet: string;
  grade: string;
  status: "Active" | "Pending" | "Inactive";
};

export default function StudentManagementPanel() {
  // Example student data
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: "Yohanes Mulugeta", wallet: "0xABC123", grade: "Grade 12", status: "Active" },
    { id: 2, name: "Rebecca Alemu", wallet: "0xDEF456", grade: "Grade 10", status: "Pending" },
    { id: 3, name: "Samuel Tesfaye", wallet: "0xGHI789", grade: "Grade 11", status: "Active" },
    { id: 4, name: "Lily Kebede", wallet: "0xJKL012", grade: "Grade 12", status: "Inactive" },
  ]);

  const [search, setSearch] = useState<string>("");
  const [filterGrade, setFilterGrade] = useState<string>("All");
  const [filterStatus, setFilterStatus] = useState<string>("All");

  // Filtered students
  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase());
    const matchesGrade = filterGrade === "All" || student.grade === filterGrade;
    const matchesStatus = filterStatus === "All" || student.status === filterStatus;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  return (
    <div className="main-container ml-[400px] pt-[150px] p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Student Management</h1>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-xl px-4 py-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={filterGrade}
          onChange={(e) => setFilterGrade(e.target.value)}
          className="border rounded-xl px-4 py-2 w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>All</option>
          <option>Grade 10</option>
          <option>Grade 11</option>
          <option>Grade 12</option>
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border rounded-xl px-4 py-2 w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>All</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Inactive</option>
        </select>

        {/* Bulk Import Button */}
        <button className="bg-green-500 text-white px-6 py-2 rounded-xl shadow hover:bg-green-600 transition w-full md:w-auto">
          Bulk Import Students
        </button>
      </div>

      {/* Students Table */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-2xl shadow-md">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="p-4 text-left rounded-tl-2xl">Student Name</th>
              <th className="p-4 text-left">Wallet ID</th>
              <th className="p-4 text-left">Grade</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left rounded-tr-2xl">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id} className="border-b hover:bg-gray-50 transition">
                <td className="p-4 flex items-center gap-2">
                  <User2 className="text-blue-500" /> {student.name}
                </td>
                <td className="p-4">{student.wallet}</td>
                <td className="p-4">{student.grade}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded-full text-white text-sm ${
                      student.status === "Active"
                        ? "bg-green-500"
                        : student.status === "Pending"
                        ? "bg-yellow-500"
                        : "bg-gray-400"
                    }`}
                  >
                    {student.status}
                  </span>
                </td>
                <td className="p-4 flex gap-2">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded-xl flex items-center gap-1 hover:bg-blue-600 transition">
                    <Eye size={16} /> View
                  </button>
                  <button className="bg-purple-500 text-white px-3 py-1 rounded-xl flex items-center gap-1 hover:bg-purple-600 transition">
                    <Award size={16} /> Mint
                  </button>
                  <button className="bg-yellow-500 text-white px-3 py-1 rounded-xl flex items-center gap-1 hover:bg-yellow-600 transition">
                    <Edit size={16} /> Update
                  </button>
                </td>
              </tr>
            ))}

            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-400">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
