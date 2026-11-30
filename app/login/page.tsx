"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase, hashPassword } from "@/app/lib/supabaseClient"

export default function LoginPage() {
  const router = useRouter()
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError("")
    const password_hash = await hashPassword(password)
    const { data, error } = await supabase.from("members").select("*").eq("phone", phone.trim()).eq("password_hash", password_hash).single()
    setLoading(false)
    if (error || !data) { setError("Wrong phone or password"); return }
    localStorage.setItem("nis21_user", JSON.stringify({ full_name: data.full_name, phone: data.phone }))
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded-2xl shadow w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-green-800 text-center">Welcome Back</h1>
        {error && <p className="bg-red-50 text-red-600 p-2 rounded text-sm">{error}</p>}
        <input required value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone" className="w-full border p-3 rounded-xl" />
        <input required type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full border p-3 rounded-xl" />
        <button disabled={loading} className="w-full bg-green-700 text-white py-3 rounded-xl font-bold">{loading ? "Checking..." : "Login"}</button>
        <p className="text-center text-sm">New here? <a href="/register" className="text-green-700 font-bold">Register</a></p>
      </form>
    </div>
  )
}