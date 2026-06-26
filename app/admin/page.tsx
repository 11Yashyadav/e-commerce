"use client";

import Link from "next/link";

export default function AdminDashboard() {
const stats = [
{
label: "Products",
value: "20+",
icon: "📦",
href: "/admin/products",
},
{
label: "Add Product",
value: "New",
icon: "➕",
href: "/admin/add-product",
},
{
label: "Discounts",
value: "Active",
icon: "🏷️",
href: "/admin/discounts",
},
{
label: "Orders",
value: "View",
icon: "📋",
href: "/admin/orders",
},
];

return (
<div>
<h1 className="font-display text-3xl font-bold text-gray-900 mb-2">
Admin Dashboard
</h1>

  <p className="text-gray-500 mb-8">
    Welcome back! Manage your store from here.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    {stats.map((s) => (
      <Link
        key={s.label}
        href={s.href}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-all hover:scale-105"
      >
        <div className="text-3xl mb-3">{s.icon}</div>

        <p className="text-2xl font-bold text-gray-900 mb-1">
          {s.value}
        </p>

        <p className="text-sm text-gray-500">
          {s.label}
        </p>
      </Link>
    ))}
  </div>

  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
    <h2 className="font-semibold text-gray-900 mb-4">
      Quick Actions
    </h2>

    <div className="flex flex-wrap gap-4">
      <Link
        href="/admin/add-product"
        className="bg-purple-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-purple-700 transition-colors text-sm"
      >
        ➕ Add New Product
      </Link>

      <Link
        href="/admin/discounts"
        className="bg-red-500 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-red-600 transition-colors text-sm"
      >
        🏷️ Create Discount
      </Link>

      <Link
        href="/admin/orders"
        className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors text-sm"
      >
        📋 View Orders
      </Link>

      <Link
        href="/products"
        className="bg-gray-100 text-gray-700 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-200 transition-colors text-sm"
      >
        🛍️ View Store
      </Link>
    </div>
  </div>
</div>

);
}