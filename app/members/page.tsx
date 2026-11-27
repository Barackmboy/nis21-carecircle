"use client";
import { useState } from "react";

const MEMBERS = [
  { name: "Mubarak Sadiq", service: "NIS/2021/001", rank: "ASI II", station: "Gombe HQ", phone: "0906 977 9044" },
  { name: "Abdulrahman Abubakar", service: "NIS/2021/002", rank: "ASI II", station: "Gombe HQ", phone: "0803 000 0002" },
  { name: "Usman Abdullahi", service: "NIS/2021/003", rank: "ASI I", station: "Billiri", phone: "0803 000 0003" },
  { name: "Fatima Musa", service: "NIS/2021/004", rank: "IC", station: "Kaltungo", phone: "0803 000 0004" },
  { name: "Ibrahim Yusuf", service: "NIS/2021/005", rank: "ASI II", station: "Gombe HQ", phone: "0803 000 0005" },
  { name: "Zainab Ali", service: "NIS/2021/006", rank: "ASI II", station: "Bajoga", phone: "0803 000 0006" },
  { name: "Musa Danjuma", service: "NIS/2021/007", rank: "ASI I", station: "Gombe HQ", phone: "0803 000 0007" },
  { name: "Hauwa Ibrahim", service: "NIS/2021/008", rank: "IC", station: "Kumo", phone: "0803 000 0008" },
];

export default function Members() {
  const [search, setSearch] = useState("");

  const filtered = MEMBERS.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.service.toLowerCase().includes(search.toLowerCase()) ||
    m.station.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-green-800 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">NIS-21 CARECIRCLE</h1>
        <a href="/dashboard" className="bg-white text-green-800 px-4 py-2 rounded-full font-bold text-sm">Back to Dashboard</a>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-black text-green-900">Members</h2>
        <p className="text-gray-500 mt-1">86 Active Members • NIS-21 Gombe</p>

        <input
          type="text"
          placeholder="Search by name, service number, or station..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mt-6 border rounded-full px-5 py-3 bg-white"
        />

        <div className="grid md:grid-cols-2 gap-4 mt-6">
          {filtered.map((m) => (
            <div key={m.service} className="bg-white rounded-2xl p-5 shadow-sm border flex justify-between items-center">
              <div>
                <p className="font-bold text-lg">{m.name}</p>
                <p className="text-gray-500 text-sm">{m.service} • {m.rank}</p>
                <p className="text-gray-500 text-sm">{m.station} • {m.phone}</p>
              </div>
              <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">Active</span>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No member found for "{search}"</p>
        )}
      </main>
    </div>
  );
}
