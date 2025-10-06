"use client";

import { User, UserCheck, UserMinus, Award } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";

interface StudentsOverviewProps {}

export default function StudentsOverview({}: StudentsOverviewProps) {
  // Stats for cards
  const stats = [
    { name: "Total Students", value: 1200, icon: <User className="w-6 h-6 text-blue-500" />, bg: "bg-blue-100" },
    { name: "Active Students", value: 950, icon: <UserCheck className="w-6 h-6 text-green-500" />, bg: "bg-green-100" },
    { name: "Pending Verification", value: 250, icon: <UserMinus className="w-6 h-6 text-yellow-500" />, bg: "bg-yellow-100" },
    { name: "Certified Students", value: 400, icon: <Award className="w-6 h-6 text-purple-500" />, bg: "bg-purple-100" },
  ];

  // Chart data for main chart
  const mainChartData = [
    { month: "Jan", Total: 100, Active: 80, Certified: 30 },
    { month: "Feb", Total: 150, Active: 120, Certified: 50 },
    { month: "Mar", Total: 200, Active: 160, Certified: 80 },
    { month: "Apr", Total: 250, Active: 200, Certified: 120 },
    { month: "May", Total: 300, Active: 250, Certified: 180 },
    { month: "Jun", Total: 350, Active: 300, Certified: 220 },
  ];

  // Data for 3 new analysis charts
  const barData = [
    { month: "Jan", Total: 100, Active: 80 },
    { month: "Feb", Total: 150, Active: 120 },
    { month: "Mar", Total: 200, Active: 160 },
  ];

  const pieData = [
    { name: "Active", value: 950 },
    { name: "Pending", value: 250 },
    { name: "Certified", value: 400 },
  ];

  const lineData = [
    { month: "Jan", Total: 100 },
    { month: "Feb", Total: 150 },
    { month: "Mar", Total: 200 },
    { month: "Apr", Total: 250 },
  ];

  const COLORS = ["#10B981", "#FBBF24", "#8B5CF6"];

  return (
    <div className="main-content pt-[150px] w-[95%]">
      {/* Stats Cards */}
      <div className="ml-[400px] p-4 bg-white rounded-2xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Students Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className={`flex flex-col items-center p-4 rounded-xl ${stat.bg}`}>
              <div className="p-3 bg-white rounded-full mb-2">{stat.icon}</div>
              <div className="text-center">
                <p className="text-lg font-bold">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Bar Chart */}
      <div className="ml-[400px] w-[78%] h-80 bg-white rounded-2xl p-4 shadow-md mb-8">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mainChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="Total" fill="#3B82F6" />
            <Bar dataKey="Active" fill="#10B981" />
            <Bar dataKey="Certified" fill="#8B5CF6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 3 Different Analysis Charts */}
      <div className="ml-[400px] flex gap-6">
        {/* Bar Chart */}
        <div className="w-[30%] h-80 bg-white rounded-2xl p-4 shadow-md">
          <h3 className="text-lg font-semibold mb-2">Monthly Bar Analysis</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={barData} margin={{ top: 20, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Total" fill="#3B82F6" />
              <Bar dataKey="Active" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="w-[30%] h-80 bg-white rounded-2xl p-4 shadow-md">
          <h3 className="text-lg font-semibold mb-2">Student Distribution</h3>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} fill="#8884d8" label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="w-[30%] h-80 bg-white rounded-2xl p-4 shadow-md">
          <h3 className="text-lg font-semibold mb-2">Monthly Growth</h3>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={lineData} margin={{ top: 20, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="Total" stroke="#3B82F6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
