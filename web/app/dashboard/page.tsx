"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LogOut } from "lucide-react";

export default function Dashboard() {
  const { user, token, logout, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !token) {
      router.push("/auth/signin");
    }
  }, [token, loading, router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950">
        <p className="text-white text-lg">Loading...</p>
      </div>
    );
  }

  if (!token || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <nav className="border-b border-zinc-900 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black text-white uppercase">PEAK Portal</h1>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-white mb-8">Welcome, {user.fullName}!</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-800 p-6 rounded-xl border border-zinc-700">
              <h3 className="text-lg font-semibold text-purple-400 mb-2">Email</h3>
              <p className="text-white">{user.email}</p>
            </div>
            
            <div className="bg-zinc-800 p-6 rounded-xl border border-zinc-700">
              <h3 className="text-lg font-semibold text-purple-400 mb-2">Role</h3>
              <p className="text-white">{user.role}</p>
            </div>
          </div>

          <p className="text-zinc-400 mt-8 text-sm">
            You are now signed in to the PEAK Portal.
          </p>
        </div>
      </main>
    </div>
  );
}
