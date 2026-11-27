export default function Register() {
  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4 py-10">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-black text-green-900 text-center">Register</h1>
        <p className="text-center text-gray-500 mt-1">Become Member of NIS-21 CareCircle</p>

        <form className="mt-8 flex flex-col gap-4">
          <input type="text" placeholder="Full Name" className="w-full border rounded-lg px-4 py-3" />
          <input type="text" placeholder="Service Number - NIS/2021/..." className="w-full border rounded-lg px-4 py-3" />
          <input type="text" placeholder="Rank - e.g. IA I" className="w-full border rounded-lg px-4 py-3" />
          <input type="text" placeholder="Phone Number" className="w-full border rounded-lg px-4 py-3" />
          <input type="password" placeholder="Password" className="w-full border rounded-lg px-4 py-3" />
          <button className="bg-yellow-400 text-black py-3 rounded-full font-bold mt-2">Register</button>
        </form>

        <p className="text-center mt-6 text-sm">Have an account? <a href="/login" className="text-green-700 font-bold">Sign In</a></p>
      </div>
    </div>
  );
}
