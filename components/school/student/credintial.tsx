"use client"
import Image from "next/image";

export default function NFTCertificateGallery() {
  // Example NFT data with real image URLs
  const nftCertificates = [
    {
      tokenId: "1234",
      title: "Grade 10 Certificate",
      school: "ABC High School",
      student: "Yohanes",
      grade: "Grade 10",
      year: 2018,
      thumbnail: "https://images.unsplash.com/photo-1581091215361-1d7edff52891?auto=format&fit=crop&w=400&q=80"
    },
    {
      tokenId: "5678",
      title: "Grade 12 Certificate",
      school: "XYZ High School",
      student: "Yohanes",
      grade: "Grade 12",
      year: 2020,
      thumbnail: "https://images.unsplash.com/photo-1562564055-71e051d9991c?auto=format&fit=crop&w=400&q=80"
    },
    {
      tokenId: "9101",
      title: "Bachelor of Science",
      school: "University of Ethiopia",
      student: "Yohanes",
      grade: "BSc",
      year: 2024,
      thumbnail: "https://images.unsplash.com/photo-1581091215372-74b7b3ecb4db?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const handleVerify = (tokenId: string) => {
    alert(`Verifying certificate with Token ID: ${tokenId}`);
    // fetch(`/verify/certificate/${tokenId}`)
  };

  return (
    <div className="main-container ml-[400px] pt-[150px] p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">NFT Certificate Gallery</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nftCertificates.map((nft, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center">
            {/* Thumbnail */}
            <div className="w-32 h-32 bg-gray-100 rounded-xl flex justify-center items-center mb-4 overflow-hidden relative">
              <Image
                src={nft.thumbnail}
                alt={nft.title}
                fill
                className="object-cover rounded-xl"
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
