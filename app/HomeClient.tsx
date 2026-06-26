"use client";
import { useState } from "react";
import { useAuth } from "@/context/AppContext";
import LoginModal from "@/components/LoginModal";

export default function HomeClient() {
  const { user } = useAuth();
  const [showLogin, setShowLogin] = useState(false);

  if (user) return null;

  return (
    <>
      <button
        onClick={() => setShowLogin(true)}
        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-8 py-4 rounded-2xl transition-all hover:scale-105"
      >
        Login to your account
      </button>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </>
  );
}
