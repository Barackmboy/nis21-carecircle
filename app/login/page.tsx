export default function Login() {
  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-black text-green-900 text-center">NIS-21 CARECIRCLE</h1>
        <p className="text-center text-gray-500 mt-1">Enter Service Number and Password</p>

        <form className="mt-8 flex flex-col gap-4">
          <div>
            <label className="font-bold text-sm">Service Number</label>
            <input type="text" placeholder="e.g. NIS/2021/001" className="w-full border rounded-lg px-4 py-3 mt-1" />
          </div>
          <div>
            <label className="font-bold text-sm">Password</label>
            <input type="password" placeholder="********" className="w-full border rounded-lg px-4 py-3 mt-1" />
          </div>
          <a href="/dashboard" className="bg-green-800 text-white py-3 rounded-full font-bold mt-2 text-center block">Enter</a>
        </form>

        <p className="text-center mt-6 text-sm"> Don't Have account? <a href="/register" className="text-green-700 font-bold">Register</a></p>
        <p className="text-center mt-2 text-sm"><a href="/" className="text-gray-500">Back Home</a></p>
      </div>
    </div>
  );
}
