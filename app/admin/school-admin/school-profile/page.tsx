"use client"
import { useState } from "react";
import { Building2, Wallet, Mail, Hash, FileDown, FileText } from "lucide-react";

export default function SchoolProfile() {
  const [schoolInfo, setSchoolInfo] = useState({
    schoolName: "EduChain Academy",
    regNumber: "SCH-2025-001",
    wallet: "0.0.3456789",
    email: "contact@educhain.org",
    network: "Hedera Testnet",
    supplyKey: "Active",
    balance: "1,245 HBAR"
  });

  return (
    <div className="main-container ml-[400px] pt-[150px] px-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">School Profile & Wallet Info</h1>

      {/* Profile Info Section */}
      <div className="bg-white shadow-md rounded-2xl p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Building2 className="text-blue-600"/> School Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-gray-600 text-sm">School Name</label>
            <p className="text-lg font-medium">{schoolInfo.schoolName}</p>
          </div>
          <div>
            <label className="text-gray-600 text-sm">Registration Number</label>
            <p className="text-lg font-medium">{schoolInfo.regNumber}</p>
          </div>
          <div>
            <label className="text-gray-600 text-sm">Email</label>
            <p className="text-lg font-medium flex items-center gap-2"><Mail size={16}/> {schoolInfo.email}</p>
          </div>
          <div>
            <label className="text-gray-600 text-sm">Wallet Address</label>
            <p className="text-lg font-mono flex items-center gap-2"><Wallet size={16}/> {schoolInfo.wallet}</p>
          </div>
        </div>
      </div>

      {/* Wallet & Network Section */}
      <div className="bg-white shadow-md rounded-2xl p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Hash className="text-green-600"/> Hedera Network Info
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-xl bg-gray-50 shadow-inner">
            <p className="text-sm text-gray-500">Network</p>
            <p className="font-semibold">{schoolInfo.network}</p>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 shadow-inner">
            <p className="text-sm text-gray-500">Supply Key</p>
            <p className={`font-semibold ${schoolInfo.supplyKey === "Active" ? "text-green-600" : "text-red-600"}`}>
              {schoolInfo.supplyKey}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 shadow-inner">
            <p className="text-sm text-gray-500">Wallet Balance</p>
            <p className="font-semibold">{schoolInfo.balance}</p>
          </div>
        </div>
      </div>

      {/* Export Section */}
      <div className="bg-white shadow-md rounded-2xl p-6 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold mb-1">Export Reports</h2>
          <p className="text-sm text-gray-500">Download school profile & wallet activity</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition">
            <FileDown size={18}/> Export CSV
          </button>
          <button className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition">
            <FileText size={18}/> Export PDF
          </button>
        </div>
      </div>

      <p className="text-gray-500 mt-4 text-sm">
        ✅ Endpoints Used: <br/>
        • GET /school/info <br/>
        • POST /school/update
      </p>
    </div>
  );
}
