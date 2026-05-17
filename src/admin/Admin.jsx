// src/admin/Admin.jsx
import React from "react";
import { Link } from "react-router-dom";

const stats = [
  { title: "ยอดขายวันนี้", value: "฿3,250" },
  { title: "คำสั่งซื้อทั้งหมด", value: "128" },
  { title: "สินค้าทั้งหมด", value: "42" },
  { title: "สมาชิกทั้งหมด", value: "356" },
];

const menus = [
  {
    title: "จัดการสินค้า",
    description: "เพิ่ม แก้ไข และลบสินค้า",
    path: "/admin/products",
    icon: "📦",
  },
  {
    title: "คำสั่งซื้อ",
    description: "ดูรายการสั่งซื้อทั้งหมด",
    path: "/admin/orders",
    icon: "🛒",
  },
  {
    title: "รหัสเกม",
    description: "เพิ่มและจัดการรหัสสินค้า",
    path: "/admin/codes",
    icon: "🔑",
  },
  {
    title: "สมาชิก",
    description: "จัดการบัญชีผู้ใช้งาน",
    path: "/admin/users",
    icon: "👥",
  },
  {
    title: "ตั้งค่าร้าน",
    description: "ตั้งค่าชื่อร้าน โลโก้ และอื่น ๆ",
    path: "/admin/settings",
    icon: "⚙️",
  },
];

export default function Admin() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/admin"
            className="logo-glow text-3xl font-extrabold text-cyan-400"
          >
            GameStore Admin
          </Link>

          <Link
            to="/"
            className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-black hover:bg-cyan-400"
          >
            กลับหน้าร้าน
          </Link>
        </div>
      </header>

      {/* Dashboard */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Title */}
        <div className="mb-10">
          <h1 className="section-title mb-2 text-4xl font-bold">
            แดชบอร์ดผู้ดูแลระบบ
          </h1>
          <p className="text-slate-400">
            จัดการสินค้า คำสั่งซื้อ รหัสเกม และสมาชิกได้จากหน้านี้
          </p>
        </div>

        {/* Stats */}
        <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass card-hover rounded-2xl p-6"
            >
              <p className="mb-2 text-slate-400">{stat.title}</p>
              <h2 className="text-3xl font-bold text-cyan-400">
                {stat.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Admin Menu */}
        <h2 className="mb-6 text-2xl font-bold">เมนูจัดการระบบ</h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menus.map((menu, index) => (
            <Link
              key={index}
              to={menu.path}
              className="glass card-hover rounded-2xl p-6 transition"
            >
              <div className="mb-4 text-4xl">{menu.icon}</div>
              <h3 className="mb-2 text-xl font-bold">{menu.title}</h3>
              <p className="text-slate-400">{menu.description}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}