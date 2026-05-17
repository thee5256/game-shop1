// src/pages/PaymentPage.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function PaymentPage() {
  const navigate = useNavigate();

  const pendingCheckout =
    JSON.parse(localStorage.getItem("pendingCheckout")) || {};

  const storeSettings =
    JSON.parse(localStorage.getItem("storeSettings")) || {};

  const qrCodeUrl = storeSettings.qrCodeUrl || "";
  const promptPay = storeSettings.promptPay || "";

  const product = pendingCheckout.product || {};
  const total =
    pendingCheckout.total || product.totalPrice || product.price || 0;

  const paymentMethod =
    pendingCheckout.paymentMethod || "PromptPay";

  const [timeLeft, setTimeLeft] = useState(300);
  const [paymentExpired, setPaymentExpired] = useState(false);
  const [slipImage, setSlipImage] = useState("");

  // ถ้าไม่มีข้อมูล ให้กลับไปหน้า checkout
  useEffect(() => {
    if (!pendingCheckout || !pendingCheckout.product) {
      navigate("/checkout");
    }
  }, [navigate]);

  // นับเวลาถอยหลัง
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPaymentExpired(true);

          alert("หมดเวลาชำระเงิน คำสั่งซื้อถูกยกเลิกอัตโนมัติ");

          localStorage.removeItem("pendingCheckout");
          navigate("/");

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  // แปลงเวลาเป็น mm:ss
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(
      secs
    ).padStart(2, "0")}`;
  };

  // อัปโหลดสลิป
  const handleSlipUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setSlipImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // ยกเลิกคำสั่งซื้อ
  const handleCancelOrder = () => {
    if (!window.confirm("ต้องการยกเลิกคำสั่งซื้อหรือไม่?")) return;

    localStorage.removeItem("pendingCheckout");
    alert("ยกเลิกคำสั่งซื้อเรียบร้อยแล้ว");
    navigate("/");
  };

  // แจ้งชำระเงิน
  const handlePaymentComplete = () => {
    if (!slipImage) {
      alert("กรุณาแนบสลิปการโอนก่อน");
      return;
    }

    const order = {
      id: Date.now(),
      product,
      customerName: pendingCheckout.customerName || "",
      email: pendingCheckout.email || "",
      uid: pendingCheckout.uid || "",
      total,
      paymentMethod,
      slipImage,
      status: "รอตรวจสอบ",
      createdAt: new Date().toISOString(),
    };

    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    existingOrders.unshift(order);

    localStorage.setItem(
      "orders",
      JSON.stringify(existingOrders)
    );

    localStorage.removeItem("pendingCheckout");
    localStorage.removeItem("checkoutProduct");

    alert("แจ้งชำระเงินเรียบร้อยแล้ว กรุณารอแอดมินตรวจสอบ");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="text-3xl font-extrabold tracking-tight text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]"
          >
            GameStore
          </Link>
        </div>
      </header>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="rounded-3xl border border-cyan-500/20 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
          {/* Title */}
          <h1 className="mb-2 text-center text-5xl font-black text-cyan-400">
            💳 ชำระเงิน
          </h1>

          <p className="mb-8 text-center text-slate-400">
            กรุณาชำระเงินภายในเวลาที่กำหนดและแนบสลิปเพื่อยืนยัน
          </p>

          {/* Product Info */}
          <div className="mb-8 rounded-2xl border border-slate-700 bg-slate-950/60 p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-slate-400">🎮 สินค้า</span>
              <span className="font-semibold text-white">
                {product.name || "สินค้า"}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-slate-400">💎 ยอดที่ต้องชำระ</span>
              <span className="text-3xl font-black text-cyan-400">
                ฿{total}
              </span>
            </div>
          </div>

          {/* Timer */}
          <div className="mb-8 text-center">
            <p className="text-slate-400">⏳ เวลาที่เหลือ</p>
            <p className="mt-2 text-6xl font-black tracking-wider text-red-400 drop-shadow-[0_0_20px_rgba(248,113,113,0.4)]">
              {formatTime(timeLeft)}
            </p>
          </div>

          {/* QR Code */}
          {qrCodeUrl ? (
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex w-fit items-center justify-center rounded-3xl bg-white p-4 shadow-[0_0_35px_rgba(34,211,238,0.25)]">
                <img
                  src={qrCodeUrl}
                  alt="QR Code"
                  className="h-auto w-full max-w-[420px] rounded-2xl object-contain"
                />
              </div>

              <p className="mb-2 text-slate-400">
                📱 สแกน QR Code ด้วยแอปธนาคาร
              </p>

              {promptPay && (
                <p className="text-lg">
                  {paymentMethod}:{" "}
                  <span className="font-bold text-cyan-400">
                    {promptPay}
                  </span>
                </p>
              )}
            </div>
          ) : (
            <p className="mb-8 text-center text-red-400">
              ยังไม่ได้ตั้งค่า QR Code ในระบบแอดมิน
            </p>
          )}

          {/* Upload Slip */}
          <div className="mx-auto mb-8 max-w-xl">
            <label className="mb-3 block text-lg font-semibold">
              📎 แนบสลิปการโอน
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleSlipUpload}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-500 file:px-4 file:py-2 file:font-semibold file:text-black hover:file:bg-cyan-400"
            />

            {slipImage && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 p-2 shadow-lg">
                <img
                  src={slipImage}
                  alt="Slip Preview"
                  className="w-full rounded-xl object-cover"
                />
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="grid gap-4 md:grid-cols-2">
            <button
              onClick={handleCancelOrder}
              className="rounded-2xl bg-red-500 py-4 text-lg font-bold text-white shadow-lg transition hover:scale-[1.02] hover:bg-red-600"
            >
              ❌ ยกเลิกคำสั่งซื้อ
            </button>

            <button
              onClick={handlePaymentComplete}
              disabled={paymentExpired}
              className="rounded-2xl bg-green-500 py-4 text-lg font-bold text-white shadow-lg transition hover:scale-[1.02] hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              ✅ ชำระเงินเรียบร้อย
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}