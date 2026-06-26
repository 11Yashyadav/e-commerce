"use client";
import { useState } from "react";
import { useAuth } from "@/context/AppContext";

interface Props { onClose: () => void; }

export default function LoginModal({ onClose }: Props) {
  const { login } = useAuth();
  const [mode, setMode] = useState<"user" | "admin">("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const presets = {
    user: { email: "user@store.com", password: "user123" },
    admin: { email: "admin@store.com", password: "admin123" }
  };

  function fillPreset(type: "user" | "admin") {
    setMode(type);
    setEmail(presets[type].email);
    setPassword(presets[type].password);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const ok = await login(email, password);
    setLoading(false);
    if (ok) { onClose(); }
    else { setError("Invalid email or password. Try the demo credentials below."); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold font-display">Welcome back</h2>
            <button onClick={onClose} className="text-purple-200 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {/* Toggle */}
          <div className="flex bg-purple-700/50 rounded-xl p-1 gap-1">
            <button
              onClick={() => fillPreset("user")}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === "user" ? "bg-white text-purple-700 shadow" : "text-purple-200 hover:text-white"}`}
            >
              🛍️ Customer Login
            </button>
            <button
              onClick={() => fillPreset("admin")}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === "admin" ? "bg-white text-purple-700 shadow" : "text-purple-200 hover:text-white"}`}
            >
              ⚙️ Admin Login
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg">{error}</div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="Enter email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : `Sign in as ${mode === "admin" ? "Admin" : "Customer"}`}
          </button>

          {/* Demo hint */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
            <p className="font-semibold mb-1">Demo credentials:</p>
            <p>Customer: user@store.com / user123</p>
            <p>Admin: admin@store.com / admin123</p>
          </div>
        </form>
      </div>
    </div>
  );
}
