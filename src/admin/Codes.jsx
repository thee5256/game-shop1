// src/admin/Codes.jsx
import React from "react";
import { Link } from "react-router-dom";

const codes = [
  {
    id: 1,
    product: "Free Fire Diamond 100",
    code: "FF-ABCD-1234-EFGH",
    status: "ยังไม่ใช้งาน",
  },
  {
    id: 2,
    product: "ROV Voucher 60",
    code: "ROV-5678-IJKL-9012",
    status: "ใช้งานแล้ว",
  },
  {
    id: 3,
    product: "COD Points 80",
    code: "COD-MNOP-3456-QRST",
    status: "ยังไม่ใช้งาน",
  },
];

export default function Codes() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/admin"
            className="logo-glow text-3xl font-extrabold text-cyan-400"
          >
            จัดการรหัสเกม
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
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="text-4xl font-bold">คลังรหัสสินค้า</h1>

          <button className="btn-glow rounded-xl bg-purple-600 px-6 py-3 font-semibold hover:bg-purple-500">
            + เพิ่มรหัสใหม่
          </button>
        </div>

        <div className="glass overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="border-b border-slate-800 bg-slate-900/50">
                <tr>
                  <th className="px-6 py-4 text-left">สินค้า</th>
                  <th className="px-6 py-4 text-left">รหัสเกม</th>
                  <th className="px-6 py-4 text-left">สถานะ</th>
                  <th className="px-6 py-4 text-left">จัดการ</th>
                </tr>
              </thead>

              <tbody>
                {codes.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-800/50"
                  >
                    <td className="px-6 py-4 font-semibold">
                      {item.product}
                    </td>
                    <td className="px-6 py-4 font-mono text-cyan-400">
                      {item.code}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`badge ${
                          item.status === "ยังไม่ใช้งาน"
                            ? "badge-success"
                            : "badge-warning"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="rounded-lg bg-red-600 px-3 py-1 text-sm font-semibold hover:bg-red-500">
                        ลบ
                      </button>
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