"use client"
import { Award, GraduationCap, BarChart2 } from 'lucide-react';

export default function StudentAdmin() {
  // Dummy data
  const studentName = "Yohanes";
  const totalCertificates = 5;
  const currentDegree = "Grade 12";
  const progression = 70; // percentage

  return (
    <div className="ml-[400px] pt-[150px] p-6 bg-gray-50 min-h-screen">
      {/* Hero / Welcome Section */}
      <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome, {studentName} 👋</h1>
        <p className="text-gray-500 mb-6">Here’s a quick overview of your progress.</p>

        {/* Quick Stats */}
        <div className="flex flex-wrap gap-6">
          {/* Total Certificates */}
          <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl shadow-sm flex-1 min-w-[200px]">
            <Award className="text-blue-500" size={28} />
            <div>
              <p className="text-gray-500 text-sm">Total NFT Certificates</p>
              <p className="text-xl font-bold">{totalCertificates}</p>
            </div>
          </div>

          {/* Current Degree */}
          <div className="flex items-center gap-4 bg-green-50 p-4 rounded-xl shadow-sm flex-1 min-w-[200px]">
            <GraduationCap className="text-green-500" size={28} />
            <div>
              <p className="text-gray-500 text-sm">Current Grade / Degree</p>
              <p className="text-xl font-bold">{currentDegree}</p>
            </div>
          </div>

          {/* Progression */}
          <div className="flex items-center gap-4 bg-yellow-50 p-4 rounded-xl shadow-sm flex-1 min-w-[200px]">
            <BarChart2 className="text-yellow-500" size={28} />
            <div className="w-full">
              <p className="text-gray-500 text-sm mb-2">Progression</p>
              <div className="w-full h-4 bg-gray-200 rounded-full">
                <div
                  className="h-4 bg-yellow-400 rounded-full"
                  style={{ width: `${progression}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">{progression}% Complete</p>
            </div>
          </div>
        </div>
      </div>

      {/* Placeholder for future sections */}
      <div className="bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-xl font-bold mb-4">Your Courses & Certificates</h2>
        <p className="text-gray-500">This section will display detailed info about your courses, certificates, and progress.</p>
      </div>
    </div>
  );
}
