"use client"
import { useState } from "react";
import { Award, X } from "lucide-react";

export default function MintCertificate() {
  const [studentName, setStudentName] = useState("");
  const [walletId, setWalletId] = useState("");
  const [grade, setGrade] = useState("");
  const [metadata, setMetadata] = useState("");
  const [successModal, setSuccessModal] = useState(false);
  const [tokenId, setTokenId] = useState("");

  const handleMint = async () => {
    // Simulate POST request and response
    const newTokenId = "0x123ABC456";
    setTokenId(newTokenId);
    setSuccessModal(true);

    // Reset form
    setStudentName("");
    setWalletId("");
    setGrade("");
    setMetadata("");
  };

  return (
    <div className="main-container ml-[400px] pt-[120px] px-6 bg-gray-50 min-h-screen flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8">Mint Certificate</h1>

      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-lg">
        <div className="flex flex-col gap-5">
          <div>
            <label className="font-semibold mb-1 block">Student Name</label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Enter student name"
              className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold mb-1 block">Wallet ID</label>
            <input
              type="text"
              value={walletId}
              onChange={(e) => setWalletId(e.target.value)}
              placeholder="Enter wallet ID"
              className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold mb-1 block">Grade Level</label>
            <input
              type="text"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              placeholder="Enter grade (e.g., Grade 12)"
              className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold mb-1 block">Metadata (IPFS URI / JSON)</label>
            <input
              type="text"
              value={metadata}
              onChange={(e) => setMetadata(e.target.value)}
              placeholder="Enter metadata link or JSON"
              className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleMint}
            className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-2xl shadow hover:bg-blue-700 transition w-full mt-4"
          >
            Mint Certificate
          </button>
        </div>
      </div>

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md relative">
            <button
              onClick={() => setSuccessModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col items-center gap-4">
              <Award size={48} className="text-green-500" />
              <h2 className="text-2xl font-bold">Certificate Minted!</h2>
              <p className="text-gray-600 text-center">
                Token ID: <span className="font-mono">{tokenId}</span>
              </p>
              <a
                href={`https://hashscan.io/testnet/token/${tokenId}`}
                target="_blank"
                className="bg-blue-600 text-white px-6 py-2 rounded-2xl hover:bg-blue-700 transition"
              >
                View on Hedera Explorer
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
