"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase, hashPassword } from "@/app/lib/supabaseClient";

export default function Register() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [serviceNumber, setServiceNumber] = useState("");
  const [rank, setRank] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const password_hash = await hashPassword(password);
    const { data, error } = await supabase.from("members").insert([{ full_name: fullName, service_number: serviceNumber, rank: rank, phone: phone, password_hash: password_hash }]).select().single();
    setLoading(false);
    if (error || !data) {
      setError("This phone is already registered or something went wrong. Try Login.");
      return;
    }
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-4 py-10">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-green-900 text-center">Register</h1>
        <p className="text-center text-gray-500 mt-1">Become Member of NIS-21 CareCircle</p>
        <form onSubmit={handleRegister} className="mt-8 flex flex-col gap-4">
          <input type="text" placeholder="Full Name" className="w-full border rounded-lg p-4 py-3" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          <input type="text" placeholder="Service Number - e.g. NIS/2021/..." className="w-full border rounded-lg p-4 py-3" value={serviceNumber} onChange={(e) => setServiceNumber(e.target.value)} required />
          <input type="text" placeholder="Rank - e.g. IA 1" className="w-full border rounded-lg p-4 py-3" value={rank} onChange={(e) => setRank(e.target.value)} required />
          <input type="text" placeholder="Phone Number" className="w-full border rounded-lg p-4 py-3" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <input type="password" placeholder="Password" className="w-full border rounded-lg p-4 py-3" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button disabled={loading} className="bg-yellow-400 text-black py-3 rounded-full font-bold w-full">{loading ? "Creating Account..." : "Register"}</button>
        </form>
        <p className="text-center mt-4 text-sm">Already have account? <a href="/login" className="text-green-700 font-bold">Login</a></p>
      </div>
    </div>
  );
}
