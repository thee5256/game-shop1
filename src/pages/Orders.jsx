// src/pages/Orders.jsx
import React from "react";
import { Link } from "react-router-dom";

const orders = [
  {
    id: "ORD-1001",
    product: "Free Fire Diamond 100",
    price: 35,
    status: "สำเร็จ",
    date: "12 พ.ค. 2026",
  },
  {
    id: "ORD-1002",
    product: "ROV Voucher 60",
    price: 19,
    status: "รอดำเนินการ",
    date: "11 พ.ค. 2026",
  },
  {
    id: "ORD-1003",
    product: "COD Points 80",
    price: 29,
    status: "สำเร็จ",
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
            to="/"
            className="logo-glow text-3xl font-extrabold text-cyan-400"
          >
            GameStore
          </Link>
        </div>
      </header>

      {/* Orders */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="section-title mb-8 text-4xl font-bold">
          ประวัติการสั่งซื้อ
        </h1>

        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="glass rounded-2xl p-6"
            >
              <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-bold">{order.product}</h3>
                  <p className="text-sm text-slate-400">
                    รหัสคำสั่งซื้อ: {order.id}
                  </p>
                </div>

                <span
                  className={`badge ${
                    order.status === "สำเร็จ"
                      ? "badge-success"
                      : "badge-warning"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="flex flex-col gap-2 text-slate-300 md:flex-row md:justify-between">
                <span>{order.date}</span>
                <span className="text-xl font-bold text-cyan-400">
                  ฿{order.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}