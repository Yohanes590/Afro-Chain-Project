"use client";
import { useState } from "react";
import { Shield, User, UserPlus, Edit2, Trash2, Search } from "lucide-react";

export default function UserRoles() {
  const [users] = useState([
    { id: 1, name: "John Admin", email: "john@school.com", role: "Super Admin" },
    { id: 2, name: "Sarah Lee", email: "sarah@abcschool.com", role: "School Admin" },
    { id: 3, name: "Mike Brown", email: "mike@xyzacademy.com", role: "Verifier" },
  ]);

  return (
    <div className="ml-[400px] pt-[120px] px-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">User Roles Management</h1>

      {/* Actions + Search */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-6">
        <div className="flex items-center border rounded-lg px-3 py-2 bg-white shadow-sm w-full md:w-1/3">
          <Search size={18} className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search users..."
            className="outline-none w-full text-sm"
          />
        </div>
        <button className="flex items-center justify-center gap-2 px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-md">
          <UserPlus size={18} /> Add New User
        </button>
      </div>

      {/* Roles Table */}
      <div className="bg-white shadow rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-6 py-3">User</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr
                key={i}
                className="border-b hover:bg-gray-50 transition duration-200"
              >
                {/* User Info */}
                <td className="px-6 py-4 flex items-center gap-2 font-medium">
                  <User size={20} className="text-gray-500" /> {user.name}
                </td>
                <td className="px-6 py-4">{user.email}</td>

                {/* Role Badge */}
                <td className="px-6 py-4">
                  {user.role === "Super Admin" && (
                    <span className="px-3 py-1 text-xs font-semibold bg-purple-100 text-purple-700 rounded-full flex items-center gap-1 w-fit">
                      <Shield size={14} /> {user.role}
                    </span>
                  )}
                  {user.role === "School Admin" && (
                    <span className="px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full flex items-center gap-1 w-fit">
                      <Shield size={14} /> {user.role}
                    </span>
                  )}
                  {user.role === "Verifier" && (
                    <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full flex items-center gap-1 w-fit">
                      <Shield size={14} /> {user.role}
                    </span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-6 py-4 flex justify-center gap-4">
                  <button className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-md flex items-center gap-1 text-sm font-medium">
                    <Edit2 size={14} /> Edit
                  </button>
                  <button className="text-red-600 hover:bg-red-50 px-3 py-1 rounded-md flex items-center gap-1 text-sm font-medium">
                    <Trash2 size={14} /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
