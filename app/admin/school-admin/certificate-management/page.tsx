"use client"
import { useState } from "react";
import { Eye, CheckCircle, XCircle, Clock } from "lucide-react";

type Certificate = {
  tokenId: string;
  studentName: string;
  grade: string;
  dateMinted: string;
  status: "Verified" | "Pending" | "Revoked";
};

export default function CertificateManagement() {
  const [certificates, setCertificates] = useState<Certificate[]>([
    { tokenId: "0xABC123", studentName: "Yohanes Mulugeta", grade: "Grade 12", dateMinted: "2025-10-01", status: "Verified" },
    { tokenId: "0xDEF456", studentName: "Rebecca Alemu", grade: "Grade 10", dateMinted: "2025-09-20", status: "Pending" },
    { tokenId: "0xGHI789", studentName: "Samuel Tesfaye", grade: "Grade 11", dateMinted: "2025-09-15", status: "Revoked" },
  ]);

  // Filter or other logic can be added later
  const getStatusBadge = (status: Certificate["status"]) => {
    switch (status) {
      case "Verified":
        return <span className="flex items-center gap-1 text-green-600 font-semibold"><CheckCircle size={16}/> Verified</span>;
      case "Pending":
        return <span className="flex items-center gap-1 text-yellow-600 font-semibold"><Clock size={16}/> Pending</span>;
      case "Revoked":
        return <span className="flex items-center gap-1 text-red-600 font-semibold"><XCircle size={16}/> Revoked</span>;
    }
  };

  return (
    <div className="main-container ml-[400px] pt-[150px] px-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Certificate Management / History</h1>

      <div className="overflow-x-auto bg-white rounded-2xl shadow-md">
        <table className="w-full table-auto">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="p-4 text-left rounded-tl-2xl">Token ID</th>
              <th className="p-4 text-left">Student Name</th>
              <th className="p-4 text-left">Grade</th>
              <th className="p-4 text-left">Date Minted</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left rounded-tr-2xl">Actions</th>
            </tr>
          </thead>
          <tbody>
            {certificates.map((cert) => (
              <tr key={cert.tokenId} className="border-b hover:bg-gray-50 transition">
                <td className="p-4 font-mono">{cert.tokenId}</td>
                <td className="p-4">{cert.studentName}</td>
                <td className="p-4">{cert.grade}</td>
                <td className="p-4">{cert.dateMinted}</td>
                <td className="p-4">{getStatusBadge(cert.status)}</td>
                <td className="p-4 flex gap-2">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded-xl flex items-center gap-1 hover:bg-blue-600 transition">
                    <Eye size={16} /> View
                  </button>
                  {cert.status === "Pending" && (
                    <button className="bg-green-500 text-white px-3 py-1 rounded-xl flex items-center gap-1 hover:bg-green-600 transition">
                      <CheckCircle size={16} /> Verify
                    </button>
                  )}
                  {cert.status !== "Revoked" && (
                    <button className="bg-red-500 text-white px-3 py-1 rounded-xl flex items-center gap-1 hover:bg-red-600 transition">
                      <XCircle size={16} /> Revoke
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {certificates.length === 0 && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-400">
                  No certificates found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-gray-500 mt-4 text-sm">
        ✅ Verified on-chain &nbsp; | &nbsp; 🕒 Pending &nbsp; | &nbsp; ❌ Revoked  
        <br />
        Endpoints used: GET /school/certificates
      </p>
    </div>
  );
}
