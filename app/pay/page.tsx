"use client";
import { useState } from "react";

export default function Pay() {
  const [amount, setAmount] = useState("5000");
  const [method, setMethod] = useState("Transfer");
  const [paid, setPaid] = useState(false);

  if (paid) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
        <div className="bg-white max-w-md w-full rounded-2xl shadow-lg p-8 text-center">
          <div className="text-6xl">✅</div>
          <h1 className="text-2xl font-black text-green-900 mt-4">Payment Successful!</h1>
          <p className="text-gray-500 mt-2">Thank you, Mubarak. Your contribution has been received.</p>
          <div className="bg-green-50 rounded-xl p-4 mt-6 text-left">
            <p><b>Amount:</b> ₦{amount}</p>
            <p><b>Method:</b> {method}</p>
            <p><b>Ref:</b> NIS21-{Math.floor(Math.random() * 90000) + 10000}</p>
            <p><b>Date:</b> {new Date().toLocaleDateString()}</p>
          </div>
          <a href="/dashboard" className="block bg-green-800 text-white py-3 rounded-full font-bold mt-6">Back to Dashboard</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-green-800 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">NIS-21 CARECIRCLE</h1>
        <a href="/dashboard" className="bg-white text-green-800 px-4 py-2 rounded-full font-bold text-sm">Back to Dashboard</a>
      </header>

      <main className="max-w-md mx-auto px-6 py-8">
        <h2 className="text-3xl font-black text-green-900">Pay Contribution</h2>
        <p className="text-gray-500 mt-1">Your current total: ₦45,000 • Keep it up!</p>

        <div className="bg-white rounded-2xl p-6 shadow-sm border mt-6">
          <p className="font-bold">Select Amount</p>
          <div className="grid grid-cols-3 gap-3 mt-3">
            {["5000", "10000", "20000"].map((a) => (
              <button
                key={a}
                onClick={() => setAmount(a)}
                className={`py-3 rounded-xl font-bold border-2 ${amount === a ? "bg-green-800 text-white border-green-800" : "border-gray-200"}`}
              >
                ₦{a}
              </button>
            ))}
          </div>

          <p className="font-bold mt-6">Payment Method</p>
          <div className="flex gap-3 mt-3">
            {["Transfer", "Cash"].map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={`flex-1 py-3 rounded-xl font-bold border-2 ${method === m ? "bg-yellow-400 border-yellow-400 text-black" : "border-gray-200"}`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mt-6">
            <p className="flex justify-between"><span>Amount:</span> <b>₦{amount}</b></p>
            <p className="flex justify-between mt-1"><span>Method:</span> <b>{method}</b></p>
            <p className="flex justify-between mt-1"><span>Member:</span> <b>Mubarak Sadiq</b></p>
          </div>

          <button
            onClick={() => setPaid(true)}
            className="w-full bg-green-800 text-white py-3 rounded-full font-bold mt-6"
          >
            Pay ₦{amount} Now
          </button>
          <p className="text-center text-gray-400 text-xs mt-3">Demo only - no real money will be taken</p>
        </div>
      </main>
    </div>
  );
}
