"use client";
import Image from "next/image";
import Link from "next/link";
import { Mail, Lock, ChevronLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState, type ChangeEvent } from "react";

export default function SignIn() {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || "Login failed");
      }

      const data = await response.json();
      login(data.token, data.user);

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 overflow-hidden">
      <div className="hidden lg:flex flex-1 relative items-center justify-center border-r border-zinc-900">
        <Image src="/images/login.jpg" alt="Login" fill className="object-cover opacity-30 grayscale" />
        <div className="absolute inset-0 bg-linear-to-r from-zinc-950 via-transparent to-zinc-950" />
        <div className="relative z-10 p-16">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors font-bold text-sm uppercase tracking-widest">
            <ChevronLeft size={16} /> Back to Home
          </Link>
          <h1 className="text-6xl font-black italic text-white uppercase leading-none">
            Welcome <br /> Back to <span className="text-purple-600">PEAK.</span>
          </h1>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-zinc-950">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <Image src="/images/Peak_logo.png" width={60} height={60} alt="Logo" className="mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white uppercase">Sign In</h2>
            <p className="text-zinc-500 mt-2 font-medium">Enter your university credentials</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <Mail size={14}/> Email Address
              </label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="srikantha@stu.ucsc.cmb.ac.lk"
                className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white focus:border-purple-600 outline-none transition-all"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <Lock size={14}/> Password
              </label>
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white focus:border-purple-600 outline-none transition-all"
                required
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm font-medium bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 py-4 rounded-2xl font-black italic uppercase text-white hover:bg-purple-700 transition-all shadow-lg shadow-purple-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Access Portal"}
            </button>
          </form>

          <p className="mt-8 text-center text-zinc-500 text-sm font-medium">
            New to the portal?{" "}
            <Link href="/auth/signup" className="text-purple-500 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}