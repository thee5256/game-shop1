// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

import logo from "../../imge/Logo-game-store.png";
import otherGameLogo from "../../imge/Logo-OtherGame.png";
import thaiflag from "../../imge/Thaiflag.jpg";

import freefireImg from "../../imge/Freefire.jpg";
import rovImg from "../../imge/Rov.jpg";
import codImg from "../../imge/Call of duty.jpg";
import pubgImg from "../../imge/PubG.jpg";
import valorantImg from "../../imge/Valolent.jpg";

const categories = [
  {
    name: "FREE FIRE",
    subtitle: "เติมเพชร ฟีฟาย",
    image: freefireImg,
    link: "/product/1",
  },
  {
    name: "ROV",
    subtitle: "เติมคูปอง ROV",
    image: rovImg,
    link: "/product/2",
  },
  {
    name: "CALL OF DUTY",
    subtitle: "COD POINTS",
    image: codImg,
    link: "/product/3",
  },
  {
    name: "PUBG MOBILE",
    subtitle: "เติม UC PUBG",
    image: pubgImg,
    link: "/product/4",
  },
  {
    name: "VALORANT",
    subtitle: "เติม VALORANT",
    image: valorantImg,
    link: "/product/5",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between px-8 py-4">
          {/* Logo + Store Name */}
          <Link to="/" className="flex items-center gap-4 flex-shrink-0">
            {/* โลโก้ร้าน */}
            <div className="rounded-2xl border border-cyan-400/40 bg-slate-900 p-2 shadow-[0_0_25px_rgba(34,211,238,0.45)]">
              <img
                src={logo}
                alt="Logo"
                className="h-16 w-16 rounded-xl object-cover"
              />
            </div>

            {/* ชื่อร้าน */}
            <div>
              <div className="flex items-center gap-3">
                <h1 className="bg-gradient-to-r from-white via-cyan-300 to-blue-500 bg-clip-text text-3xl xl:text-4xl font-extrabold text-transparent whitespace-nowrap">
                  GAMESTORE555
                </h1>

                {/* ธงชาติไทย */}
                <img
                  src={thaiflag}
                  alt="Thai Flag"
                  className="h-8 w-12 rounded object-cover"
                />
              </div>

              <p className="text-sm xl:text-base font-bold text-white whitespace-nowrap">
                ⚡ ร้านขายรหัสเกมออนไลน์ ⚡
              </p>
            </div>
          </Link>

          {/* ================= MENU ================= */}
          <nav className="hidden xl:flex items-center gap-5 2xl:gap-7 text-sm 2xl:text-base ml-8">
            <Link
              to="/"
              className="font-semibold text-cyan-400 whitespace-nowrap"
            >
              หน้าแรก
            </Link>

            <Link
              to="/products"
              className="hover:text-cyan-400 whitespace-nowrap"
            >
              สินค้า
            </Link>

            <Link
              to="/orders"
              className="hover:text-cyan-400 whitespace-nowrap"
            >
              ประวัติการสั่งซื้อ
            </Link>

            <Link
              to="/how-to-order"
              className="hover:text-cyan-400 whitespace-nowrap"
            >
              วิธีการสั่งซื้อ
            </Link>

            <Link
              to="/checkout"
              className="hover:text-cyan-400 whitespace-nowrap"
            >
              เติมเงิน
            </Link>

            <Link
              to="/contact"
              className="hover:text-cyan-400 whitespace-nowrap"
            >
              ติดต่อเรา
            </Link>

            <Link
              to="/login"
              className="rounded-xl border border-cyan-400 px-4 py-2 text-cyan-400 transition hover:bg-cyan-400 hover:text-black whitespace-nowrap"
            >
              เข้าสู่ระบบ
            </Link>

            <Link
              to="/register"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 font-semibold transition hover:scale-105 whitespace-nowrap"
            >
              สมัครสมาชิก
            </Link>
          </nav>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-[#040b23] to-[#071738] shadow-[0_0_40px_rgba(34,211,238,0.15)]">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            {/* Left */}
            <div className="p-10">
              <h2 className="text-5xl font-black leading-tight md:text-6xl">
                ซื้อรหัสเกม
                <span className="mt-2 block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  ได้ทันที 24 ชั่วโมง
                </span>
              </h2>

              <p className="mt-6 text-xl font-semibold text-slate-200 md:text-2xl">
                รวดเร็ว ปลอดภัย มั่นใจ ได้รหัส 100%
              </p>

              {/* Features */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  "⚡ รับรหัสทันที",
                  "🛡️ ปลอดภัย",
                  "🎧 บริการ 24 ชม.",
                  "🏅 ราคาถูก",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-cyan-500/30 bg-slate-900/50 p-4 text-center"
                  >
                    <span className="font-bold">{item}</span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <Link
                to="/products"
                className="mt-8 block w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-5 text-center text-2xl font-bold shadow-[0_0_30px_rgba(34,211,238,0.35)] transition hover:scale-[1.02]"
              >
                🛍️ เลือกซื้อสินค้าเลย
              </Link>
            </div>

            {/* Right */}
            <div className="h-full min-h-[500px] lg:min-h-[620px] flex items-center justify-center p-4">
              <img
                src={otherGameLogo}
                alt="Other Game Logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORY TITLE ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-4">
        <h3 className="mb-6 text-center text-4xl font-extrabold">
          🎮 หมวดหมู่เกมยอดนิยม
        </h3>
      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="mx-auto max-w-7xl px-4 pb-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className="overflow-hidden rounded-2xl border border-cyan-500/20 bg-slate-900 shadow-lg transition hover:scale-105 hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-40 w-full object-cover"
              />

              <div className="p-4">
                <h4 className="text-xl font-extrabold">{item.name}</h4>
                <p className="mt-1 text-sm text-slate-400">{item.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-400">
        © 2026 GAMESTORE555. All rights reserved.
      </footer>
    </div>
  );
}