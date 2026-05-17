// src/pages/Checkout.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();

  // ดึงข้อมูลสินค้าที่เลือกซื้อ
  const checkoutProduct =
    JSON.parse(localStorage.getItem("checkoutProduct")) || {};

  const total = checkoutProduct.totalPrice || checkoutProduct.price || 0;

  // ข้อมูลฟอร์ม
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [uid, setUid] = useState(checkoutProduct.uid || "");
  const [paymentMethod, setPaymentMethod] = useState("PromptPay");

  // กดยืนยันการชำระเงิน -> บันทึกข้อมูลและไปหน้า PaymentSlip
  const handleStartPayment = () => {
    if (!customerName.trim()) {
      alert("กรุณากรอกชื่อของคุณ");
      return;
    }

    if (!email.trim()) {
      alert("กรุณากรอกอีเมล");
      return;
    }

    if (!uid.trim()) {
      alert("กรุณากรอก UID หรือข้อมูลที่ใช้เติมเกม");
      return;
    }

    // เก็บข้อมูลไปใช้ในหน้า PaymentSlip.jsx
    const pendingCheckout = {
      product: checkoutProduct,
      total,
      customerName,
      email,
      uid,
      paymentMethod,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "pendingCheckout",
      JSON.stringify(pendingCheckout)
    );

    // ไปหน้าอัปโหลดสลิป
    navigate("/payment");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="text-3xl font-extrabold text-cyan-400"
          >
            GameStore
          </Link>
        </div>
      </header>

      {/* Checkout */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="mb-8 text-4xl font-bold">ชำระเงิน</h1>

        <div className="grid gap-8 md:grid-cols-2">
          {/* ข้อมูลผู้ซื้อ */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="mb-6 text-2xl font-bold">ข้อมูลผู้ซื้อ</h2>

            <div className="space-y-4">
              {/* ชื่อ */}
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="ชื่อของคุณ"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />

              {/* อีเมล */}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="อีเมล"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />

              {/* UID */}
              <textarea
                rows="4"
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                placeholder="UID หรือข้อมูลที่ใช้เติมเกม"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />

              {/* วิธีชำระเงิน */}
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              >
                <option value="PromptPay">PromptPay</option>
                <option value="TrueMoney Wallet">
                  TrueMoney Wallet
                </option>
                <option value="ธนาคาร">ธนาคาร</option>
              </select>
            </div>
          </div>

          {/* สรุปรายการ */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="mb-6 text-2xl font-bold">สรุปรายการ</h2>

            <div className="mb-3 flex justify-between text-slate-300">
              <span>{checkoutProduct.name || "สินค้า"}</span>
              <span>฿{total}</span>
            </div>

            {/* แสดงจำนวน ถ้ามี */}
            {checkoutProduct.quantity && (
              <div className="mb-3 flex justify-between text-slate-400">
                <span>จำนวน</span>
                <span>{checkoutProduct.quantity}</span>
              </div>
            )}

            {/* แสดง UID ถ้ามี */}
            {uid && (
              <div className="mb-3 flex justify-between text-slate-400">
                <span>UID</span>
                <span className="max-w-[180px] truncate text-right">
                  {uid}
                </span>
              </div>
            )}

            {/* วิธีชำระเงิน */}
            <div className="mb-6 flex justify-between text-slate-400">
              <span>วิธีชำระเงิน</span>
              <span>{paymentMethod}</span>
            </div>

            {/* รวมทั้งหมด */}
            <div className="mb-6 flex justify-between border-t border-slate-700 pt-4 text-2xl font-bold">
              <span>รวมทั้งหมด</span>
              <span className="text-cyan-400">฿{total}</span>
            </div>

            {/* ปุ่มยืนยัน */}
            <button
              onClick={handleStartPayment}
              className="w-full rounded-xl bg-cyan-500 py-4 text-lg font-bold text-black transition hover:bg-cyan-400"
            >
              ยืนยันการชำระเงิน
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}