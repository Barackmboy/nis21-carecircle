"use client";
import { useState } from "react";

export default function Help() {
  const [type, setType] = useState("Medical");
  const [amount, setAmount] = useState("50000");
  const [reason, setReason] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
        <div className="bg-white max-w-md w-full rounded-xl shadow-lg p-8 text-center">
          <div className="text-6xl">✅</div>
          <h1 className="text-2xl font-black text-green-900 mt-4">Request Sent!</h1>
          <p className="text-gray-500 mt-2">Your request for <b>{type}</b> has been sent to the Admin.</p>
          <p className="text-gray-500">Admin will contact you within 24 hours.</p>
          <div className="bg-yellow-50 rounded-xl p-4 mt-6 text-left">
            <p><b>Amount:</b> ₦{amount}</p>
            <p><b>Status:</b> <span className="text-yellow-600 font-bold">Pending Review</span></p>
          </div>
          <a href="/dashboard" className="block bg-green-800 text-white py-3 rounded-full font-bold mt-6">Back to Dashboard</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-green-800 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="font-black text-xl">🤝 Request Help</h1>
        <a href="/dashboard" className="text-sm underline">Back</a>
      </header>
      <div className="max-w-md mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <label className="font-bold text-sm">Type of Help</label>
          <select value={type} onChange={(e) => setType(e.target.value)} className="w-full border rounded-lg p-3 mt-1 mb-4">
            <option>Medical</option>
            <option>School Fees</option>
            <option>Business</option>
            <option>Emergency</option>
          </select>
          <label className="font-bold text-sm">Amount (₦)</label>
          <input value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full border rounded-lg p-3 mt-1 mb-4" />
          <label className="font-bold text-sm">Reason</label>
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Explain why you need help..." className="w-full border rounded-lg p-3 mt-1 mb-4" rows={4} />
          <button onClick={() => setSent(true)} className="w-full bg-green-800 text-white py-3 rounded-full font-bold">Send Request</button>
        </div>
      </div>
    </div>
  );
}
