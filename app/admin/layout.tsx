"use client";
import Link from "next/link";
import { useAuth } from "@/context/AppContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAdmin) router.replace("/");
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Access Required</h2>
          <p className="text-gray-500">Please login as an admin to access this area.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-gray-300 p-6 flex-shrink-0">
        <div className="mb-8">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Admin Panel</p>
          <p className="text-white font-semibold">{user?.name}</p>
        </div>
        <nav className="space-y-2">
          {[
            { href: "/admin", label: "Dashboard", icon: "📊" },
            { href: "/admin/add-product", label: "Add Product", icon: "➕" },
            { href: "/admin/products", label: "My Products", icon: "📦" },
            { href: "/admin/discounts", label: "Discounts", icon: "🏷️" },
            { href: "/admin/orders", label: "Orders", icon: "🛍️" },
          ].map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800 hover:text-white transition-all text-sm"
            >
              <span>{icon}</span>
              <span>{label}</span>
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-800">
            <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800 hover:text-white transition-all text-sm">
              <span>🏠</span><span>Back to Store</span>
            </Link>
          </div>
        </nav>
      </aside>

      {/* Content */}
      <div className="flex-1 bg-gray-50 p-8">{children}</div>
    </div>
  );
}
