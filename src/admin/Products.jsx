// src/admin/Products.jsx
import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Free Fire Diamond 100",
    category: "Free Fire",
    price: 35,
    stock: 120,
    status: "พร้อมขาย",
  },
  {
    id: 2,
    name: "ROV Voucher 60",
    category: "ROV",
    price: 19,
    stock: 85,
    status: "พร้อมขาย",
  },
  {
    id: 3,
    name: "COD Points 80",
    category: "Call of Duty",
    price: 29,
    stock: 42,
    status: "พร้อมขาย",
  },
];

export default function Products() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/admin"
            className="logo-glow text-3xl font-extrabold text-cyan-400"
          >
            จัดการสินค้า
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
        {/* Top Bar */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="text-4xl font-bold">รายการสินค้า</h1>

          <button className="btn-glow rounded-xl bg-purple-600 px-6 py-3 font-semibold hover:bg-purple-500">
            + เพิ่มสินค้าใหม่
          </button>
        </div>

        {/* Table */}
        <div className="glass overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead className="border-b border-slate-800 bg-slate-900/50">
                <tr>
                  <th className="px-6 py-4 text-left">ชื่อสินค้า</th>
                  <th className="px-6 py-4 text-left">หมวดหมู่</th>
                  <th className="px-6 py-4 text-left">ราคา</th>
                  <th className="px-6 py-4 text-left">สต็อก</th>
                  <th className="px-6 py-4 text-left">สถานะ</th>
                  <th className="px-6 py-4 text-left">จัดการ</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-slate-800/50"
                  >
                    <td className="px-6 py-4 font-semibold">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 text-slate-300">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 text-cyan-400 font-bold">
                      ฿{product.price}
                    </td>
                    <td className="px-6 py-4">{product.stock}</td>
                    <td className="px-6 py-4">
                      <span className="badge badge-success">
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="rounded-lg bg-yellow-500 px-3 py-1 text-sm font-semibold text-black hover:bg-yellow-400">
                          แก้ไข
                        </button>
                        <button className="rounded-lg bg-red-600 px-3 py-1 text-sm font-semibold hover:bg-red-500">
                          ลบ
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