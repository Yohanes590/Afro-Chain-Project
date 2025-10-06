"use client";
import { Settings2, ShieldCheckIcon, Save, RefreshCw } from "lucide-react";

export default function SettingsComponent() {
  return (
    <div className="ml-[400px] pt-[120px] px-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Settings2 size={24} /> System Settings
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
          <h2 className="text-xl font-semibold">General Settings</h2>
          <div className="flex flex-col gap-3">
            <label className="text-gray-600">System Name</label>
            <input
              type="text"
              placeholder="Edu Chain"
              className="border rounded-lg p-2 outline-none"
            />

            <label className="text-gray-600">Admin Email</label>
            <input
              type="email"
              placeholder="admin@educhain.com"
              className="border rounded-lg p-2 outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow">
            <Save size={18} /> Save Changes
          </button>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <ShieldCheckIcon size={20} /> Security & Privacy
          </h2>
          <div className="flex flex-col gap-3">
            <label className="text-gray-600">Password Policy</label>
            <select className="border rounded-lg p-2 outline-none">
              <option>Standard (8+ chars)</option>
              <option>Strong (12+ chars + symbols)</option>
            </select>

            <label className="text-gray-600">Two-Factor Authentication</label>
            <select className="border rounded-lg p-2 outline-none">
              <option>Disabled</option>
              <option>Enabled</option>
            </select>
          </div>
          <div className="flex gap-3 mt-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow">
              <Save size={18} /> Update Security
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition shadow">
              <RefreshCw size={18} /> Reset Defaults
            </button>
          </div>
        </div>

        {/* System Configuration */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4 lg:col-span-2">
          <h2 className="text-xl font-semibold">System Configuration</h2>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
            <div className="flex flex-col flex-1">
              <label className="text-gray-600">Hedera Network</label>
              <select className="border rounded-lg p-2 outline-none">
                <option>Testnet</option>
                <option>Mainnet</option>
              </select>
            </div>
            <div className="flex flex-col flex-1">
              <label className="text-gray-600">Refresh Interval (sec)</label>
              <input
                type="number"
                placeholder="60"
                className="border rounded-lg p-2 outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow mt-3 md:mt-0">
              <Save size={18} /> Apply Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
