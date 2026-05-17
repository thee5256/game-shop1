// src/admin/Orders.jsx
import React from "react";
import { Link } from "react-router-dom";

const orders = [
  {
    id: "ORD-1001",
    customer: "Meryjane",
    product: "Free Fire Diamond 100",
    total: 35,
    status: "สำเร็จ",
    date: "12 พ.ค. 2026",
  },
  {
    id: "ORD-1002",
    customer: "Player01",
    product: "ROV Voucher 60",
    total: 19,
    status: "รอดำเนินการ",
    date: "11 พ.ค. 2026",
  },
  {
    id: "ORD-1003",
    customer: "GamerX",
    product: "COD Points 80",
    total: 29,
    status: "ยกเลิก",
    date: "10 พ.ค. 2026",
  },
];

export default function Orders() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/admin"
            className="logo-glow text-3xl font-extrabold text-cyan-400"
          >
            จัดการคำสั่งซื้อ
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
        <h1 className="mb-8 text-4xl font-bold">รายการคำสั่งซื้อ</h1>

        <div className="glass overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="border-b border-slate-800 bg-slate-900/50">
                <tr>
                  <th className="px-6 py-4 text-left">เลขคำสั่งซื้อ</th>
                  <th className="px-6 py-4 text-left">ลูกค้า</th>
                  <th className="px-6 py-4 text-left">สินค้า</th>
                  <th className="px-6 py-4 text-left">ยอดรวม</th>
                  <th className="px-6 py-4 text-left">สถานะ</th>
                  <th className="px-6 py-4 text-left">วันที่</th>
                  <th className="px-6 py-4 text-left">จัดการ</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-slate-800/50"
                  >
                    <td className="px-6 py-4 font-semibold">
                      {order.id}
                    </td>
                    <td className="px-6 py-4">{order.customer}</td>
                    <td className="px-6 py-4 text-slate-300">
                      {order.product}
                    </td>
                    <td className="px-6 py-4 font-bold text-cyan-400">
                      ฿{order.total}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`badge ${
                          order.status === "สำเร็จ"
                            ? "badge-success"
                            : order.status === "รอดำเนินการ"
                            ? "badge-warning"
                            : "badge-danger"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      {order.date}
                    </td>
                    <td className="px-6 py-4">
                      <button className="rounded-lg bg-cyan-500 px-3 py-1 text-sm font-semibold text-black hover:bg-cyan-400">
                        ดูรายละเอียด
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