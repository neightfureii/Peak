"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, School, Phone, Hash, ChevronLeft, Lock, Eye, EyeOff } from "lucide-react";

interface FormData {
  fullName: string;
  registrationNumber: string;
  email: string;
  faculty: string;
  contact: string;
  password: string;
  confirmPassword: string;
}

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    registrationNumber: "",
    email: "",
    faculty: "",
    contact: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          registrationNumber: formData.registrationNumber,
        }),
      });

      if (!res.ok) {
        const msg = await res.text();
        setError(msg || "Registration failed. Please try again.");
        return;
      }

      router.push("/auth/signin?registered=true");
    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl focus:border-purple-600 outline-none transition-all text-white";

  return (
    <div className="flex h-screen bg-zinc-950 overflow-hidden">
      {/* Left panel — unchanged */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center border-r border-zinc-900">
        <Image src="/images/login.jpg" alt="Signup" fill className="object-cover opacity-30 grayscale" />
        <div className="absolute inset-0 bg-linear-to-r from-zinc-950 via-transparent to-zinc-950" />
        <div className="relative z-10 p-16">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors font-bold text-sm uppercase tracking-widest">
            <ChevronLeft size={16} /> Back to Home
          </Link>
          <h1 className="text-6xl font-black italic text-white uppercase leading-none">
            Join the <br /><span className="text-purple-600">PEAK</span> Community.
          </h1>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto custom-scrollbar">
        <div className="w-full max-w-lg">
          <div className="mb-10 text-center">
            <Image src="/images/Peak_logo.png" width={60} height={60} alt="Logo" className="mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white uppercase">Create Account</h2>
            <p className="text-zinc-500 mt-2 font-medium">Register for the Physical Education Portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                  <User size={14} /> Full Name
                </label>
                <input
                  name="fullName"
                  type="text"
                  placeholder="P.M.A.T. Srikantha"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                  <Hash size={14} /> Reg No
                </label>
                <input
                  name="registrationNumber"
                  type="text"
                  placeholder="22001956"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <Mail size={14} /> University Email
              </label>
              <input
                name="email"
                type="email"
                placeholder="student@stu.ucsc.cmb.ac.lk"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                  <School size={14} /> Faculty
                </label>
                <select
                  name="faculty"
                  value={formData.faculty}
                  onChange={handleChange}
                  className={inputClass + " appearance-none"}
                >
                  <option>Select Faculty</option>
                  <option>UCSC</option>
                  <option>Science</option>
                  <option>Management</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                  <Phone size={14} /> Contact
                </label>
                <input
                  name="contact"
                  type="tel"
                  placeholder="07XXXXXXXX"
                  value={formData.contact}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <Lock size={14} /> Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className={inputClass + " pr-12"}
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <Lock size={14} /> Confirm Password
              </label>
              <input
                name="confirmPassword"
                type="password"
                placeholder="Repeat your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Error message */}
            {error && (
              <p className="text-red-400 text-sm font-medium bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 py-4 rounded-2xl font-black italic uppercase text-white hover:bg-purple-700 transition-all shadow-lg shadow-purple-600/20 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-8 text-center text-zinc-500 text-sm font-medium">
            Already have an account?{" "}
            <Link href="/auth/signin" className="text-purple-500 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}