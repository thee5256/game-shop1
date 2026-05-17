// src/admin/Users.jsx
import React from "react";
import { Link } from "react-router-dom";

const users = [
  {
    id: 1,
    username: "Meryjane",
    email: "meryjane@example.com",
    role: "admin",
    status: "ใช้งานปกติ",
  },
  {
    id: 2,
    username: "Player01",
    email: "player01@example.com",
    role: "customer",
    status: "ใช้งานปกติ",
  },
  {
    id: 3,
    username: "GamerX",
    email: "gamerx@example.com",
    role: "customer",
    status: "ระงับการใช้งาน",
  },
];

export default function Users() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/admin"
            className="logo-glow text-3xl font-extrabold text-cyan-400"
          >
            จัดการสมาชิก
          </Link>

          <Link
            to="/admin"
            className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-black hover:bg-cyan-400"
          >
            กลับแดชบอร์ด
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="mb-8 text-4xl font-bold">รายชื่อสมาชิก</h1>

        <div className="glass overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="border-b border-slate-800 bg-slate-900/50">
                <tr>
                  <th className="px-6 py-4 text-left">ชื่อผู้ใช้</th>
                  <th className="px-6 py-4 text-left">อีเมล</th>
                  <th className="px-6 py-4 text-left">สิทธิ์</th>
                  <th className="px-6 py-4 text-left">สถานะ</th>
                  <th className="px-6 py-4 text-left">จัดการ</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-slate-800/50"
                  >
                    <td className="px-6 py-4 font-semibold">
                      {user.username}
                    </td>
                    <td className="px-6 py-4 text-slate-300">
                      {user.email}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`badge ${
                          user.role === "admin"
                            ? "badge-warning"
                            : "badge-success"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`badge ${
                          user.status === "ใช้งานปกติ"
                            ? "badge-success"
                            : "badge-danger"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="rounded-lg bg-yellow-500 px-3 py-1 text-sm font-semibold text-black hover:bg-yellow-400">
                          แก้ไข
                        </button>
                        <button className="rounded-lg bg-red-600 px-3 py-1 text-sm font-semibold hover:bg-red-500">
                          ระงับ
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}