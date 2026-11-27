export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* TOP BAR */}
      <header className="bg-green-800 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">NIS-21 CARECIRCLE</h1>
        <div className="flex items-center gap-3">
          <span className="bg-green-700 px-3 py-1 rounded-full text-sm">Mubarak Sadiq • IA I</span>
          <a href="/" className="bg-white text-green-800 px-4 py-2 rounded-full font-bold text-sm">Logout</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* WELCOME */}
        <h2 className="text-3xl font-black text-green-900">HELLO, Mubarak 👋</h2>
        <p className="text-gray-500 mt-1">Welcome back to NIS-21 CareCircle • Today is a good day to help someone.</p>

        {/* 3 BOXES */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <p className="text-gray-500 text-sm">My Total Contribution</p>
            <h3 className="text-3xl font-black mt-2">₦45,000</h3>
            <p className="text-green-600 text-sm mt-1">+ ₦5,000 this month</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <p className="text-gray-500 text-sm">Welfare Balance</p>
            <h3 className="text-3xl font-black mt-2">₦3,270,500</h3>
            <p className="text-gray-500 text-sm mt-1">Available for members</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <p className="text-gray-500 text-sm">Active Members</p>
            <h3 className="text-3xl font-black mt-2">63</h3>
            <p className="text-gray-500 text-sm mt-1">NIS-21 CareCircle</p>
          </div>
        </div>

        {/* 2 COLUMNS */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {/* ANNOUNCEMENTS */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <h3 className="font-bold text-xl text-green-900">Announcements</h3>
            <div className="mt-4 flex flex-col gap-4">
              <div className="border-l-4 border-green-700 pl-4">
                <p className="font-bold">Monthly Meeting - Saturday</p>
                <p className="text-gray-500 text-sm">All members to meet at Command HQ by 5pm.</p>
              </div>
              <div className="border-l-4 border-yellow-400 pl-4">
                <p className="font-bold">Contribution Deadline</p>
                <p className="text-gray-500 text-sm">Please pay your ₦5,000 before 30th of Every End of the month</p>
              </div>
              <div className="border-l-4 border-green-700 pl-4">
                <p className="font-bold">Promotion Congratulations</p>
                <p className="text-gray-500 text-sm">Congratulations to 37 members promoted this month!</p>
              </div>
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <h3 className="font-bold text-xl text-green-900">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <a href="/pay" className="bg-green-800 text-white py-4 rounded-xl font-bold text-center">Pay Contribution</a>
              <a href="/help" className="bg-yellow-400 text-black py-4 rounded-xl font-bold text-center">Request Help</a>
              <a href="/members" className="border-2 border-green-800 text-green-800 py-4 rounded-xl font-bold text-center">View Members</a>
              <a href="/profile" className="border-2 border-green-800 text-green-800 py-4 rounded-xl font-bold text-center">My Profile</a>
            </div>
            <p className="text-gray-500 text-sm mt-6 text-center">Need help? Contact Admin on WhatsApp or Phone Number</p>
          </div>
        </div>
      </main>
    </div>
  );
}
