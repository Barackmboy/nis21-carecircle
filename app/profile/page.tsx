"use client";

export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-green-800 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="font-black text-xl">👤 My Profile</h1>
        <a href="/dashboard" className="text-sm underline">Back</a>
      </header>

      <div className="max-w-md mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="w-24 h-24 bg-green-800 text-white text-4xl font-black rounded-full flex items-center justify-center mx-auto">M</div>
          <h2 className="text-2xl font-black mt-4">Mubarak Sadiq</h2>
          <p className="text-gray-500">Member - NIS 21</p>
          <span className="inline-block bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full mt-2">● Active Member</span>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mt-4 space-y-3">
          <div className="flex justify-between"><span className="text-gray-500">Phone</span><b>0803 123 4567</b></div>
          <div className="flex justify-between"><span className="text-gray-500">Email</span><b>mubarak@email.com</b></div>
          <div className="flex justify-between"><span className="text-gray-500">Joined</span><b>Jan 2025</b></div>
          <div className="flex justify-between"><span className="text-gray-500">Total Contributed</span><b className="text-green-700">₦120,000</b></div>
          <div className="flex justify-between"><span className="text-gray-500">Total Received</span><b>₦45,000</b></div>
        </div>

        <a href="/login" className="block text-center w-full bg-red-600 text-white py-3 rounded-full font-bold mt-4">Logout</a>
      </div>
    </div>
  );
}
