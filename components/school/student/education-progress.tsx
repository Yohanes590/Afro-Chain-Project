"use client"
import Image from "next/image";
import { Award } from "lucide-react";

export default function NFTCertificateGallery() {
  const nftCertificates = [
    {
      tokenId: "1234",
      title: "Grade 10 Certificate",
      school: "ABC High School",
      student: "Yohanes",
      grade: "Grade 10",
      year: 2018,
      thumbnail: "https://picsum.photos/id/1015/400/400" // stable placeholder
    },
    {
      tokenId: "5678",
      title: "Grade 12 Certificate",
      school: "XYZ High School",
      student: "Yohanes",
      grade: "Grade 12",
      year: 2020,
      thumbnail: "https://picsum.photos/id/1016/400/400"
    },
    {
      tokenId: "9101",
      title: "Bachelor of Science",
      school: "University of Ethiopia",
      student: "Yohanes",
      grade: "BSc",
      year: 2024,
      thumbnail: "https://picsum.photos/id/1018/400/400"
    }
  ];

  const handleVerify = (tokenId: string) => {
    alert(`Verifying certificate with Token ID: ${tokenId}`);
  };

  return (
    <div className="main-container ml-[400px] pt-[150px] p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">NFT Certificate Gallery</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nftCertificates.map((nft, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center">
            {/* Thumbnail */}
            <div className="w-32 h-32 relative rounded-xl overflow-hidden mb-4">
              <Image
                src={nft.thumbnail}
                alt={nft.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Certificate Info */}
            <h2 className="text-xl font-semibold text-center">{nft.title}</h2>
            <p className="text-gray-500 text-sm mb-1 text-center">{nft.school}</p>
            <p className="text-gray-400 text-sm text-center">
              {nft.student} • {nft.grade} • {nft.year}
            </p>

            {/* Verify Button */}
            <button
              onClick={() => handleVerify(nft.tokenId)}
              className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
            >
              Verify
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
