// src/pages/ProductDetail.jsx
import React, { useMemo, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import diamond1 from "../../imge/Fdaimond1.jpg";
import diamond2 from "../../imge/Fdaimond2.jpg";
import diamond3 from "../../imge/Fdaimond3.jpg";
import diamond4 from "../../imge/Fdaimond4.jpg";
import diamond5 from "../../imge/Fdaimond5.jpg";
import diamond6 from "../../imge/Fdaimond6.jpg";

// แพ็กเกจเพชร
const diamondPackages = [
  {
    id: 1,
    name: "Free Fire Diamond 100",
    diamonds: 100,
    price: 35,
    image: diamond1,
  },
  {
    id: 2,
    name: "Free Fire Diamond 310",
    diamonds: 310,
    price: 99,
    image: diamond2,
  },
  {
    id: 3,
    name: "Free Fire Diamond 520",
    diamonds: 520,
    price: 159,
    image: diamond3,
  },
  {
    id: 4,
    name: "Free Fire Diamond 1060",
    diamonds: 1060,
    price: 319,
    image: diamond4,
  },
  {
    id: 5,
    name: "Free Fire Diamond 2180",
    diamonds: 2180,
    price: 639,
    image: diamond5,
  },
  {
    id: 6,
    name: "Free Fire Diamond 5600",
    diamonds: 5600,
    price: 1599,
    image: diamond6,
  },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const initialPackage =
    diamondPackages.find((item) => item.id === Number(id)) ||
    diamondPackages[0];

  const [selectedPackageId, setSelectedPackageId] = useState(
    initialPackage.id
  );
  const [playerUid, setPlayerUid] = useState("");
  const [quantity, setQuantity] = useState(1);

  const selectedPackage = useMemo(() => {
    return (
      diamondPackages.find(
        (item) => item.id === selectedPackageId
      ) || diamondPackages[0]
    );
  }, [selectedPackageId]);

  const totalPrice = selectedPackage.price * quantity;

  // เลือกแพ็ก
  const handleSelectPackage = (pkg) => {
    setSelectedPackageId(pkg.id);
    navigate(`/product/${pkg.id}`);
  };

  // ซื้อสินค้า
  const handleBuyNow = () => {
    if (!playerUid.trim()) {
      alert("กรุณากรอก UID");
      return;
    }

    const productData = {
      id: selectedPackage.id,
      name: selectedPackage.name,
      diamonds: selectedPackage.diamonds,
      price: selectedPackage.price,
      quantity,
      totalPrice,
      uid: playerUid,
      image: selectedPackage.image,
    };

    localStorage.setItem(
      "checkoutProduct",
      JSON.stringify(productData)
    );

    navigate("/checkout");
  };

  // เพิ่มลงตะกร้า
  const handleAddToCart = () => {
    const productData = {
      id: selectedPackage.id,
      name: selectedPackage.name,
      diamonds: selectedPackage.diamonds,
      price: selectedPackage.price,
      quantity,
      totalPrice,
      uid: playerUid,
      image: selectedPackage.image,
    };

    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    existingCart.push(productData);

    localStorage.setItem("cart", JSON.stringify(existingCart));

    alert("เพิ่มสินค้าลงตะกร้าเรียบร้อยแล้ว");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link
            to="/"
            className="text-4xl font-extrabold tracking-tight text-cyan-400 transition hover:text-cyan-300"
          >
            GameStore
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              to="/"
              className="font-medium text-white transition hover:text-cyan-400"
            >
              หน้าแรก
            </Link>

            <Link
              to="/cart"
              className="font-medium text-white transition hover:text-cyan-400"
            >
              ตะกร้าสินค้า
            </Link>

            <Link
              to="/checkout"
              className="font-medium text-white transition hover:text-cyan-400"
            >
              ชำระเงิน
            </Link>

            <Link
              to="/login"
              className="font-medium text-white transition hover:text-cyan-400"
            >
              เข้าสู่ระบบ
            </Link>

            <Link
              to="/register"
              className="rounded-xl bg-cyan-500 px-5 py-2 font-semibold text-black transition hover:bg-cyan-400"
            >
              สมัครสมาชิก
            </Link>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* รูปใหญ่ */}
          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-6 shadow-2xl shadow-cyan-500/10">
            <img
              src={selectedPackage.image}
              alt={selectedPackage.name}
              className="w-full rounded-3xl object-cover"
            />
          </div>

          {/* รายละเอียด */}
          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8 shadow-2xl shadow-cyan-500/10">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-cyan-400">
              พร้อมส่งทันที
            </p>

            <h1 className="text-4xl font-black leading-tight">
              {selectedPackage.name}
            </h1>

            <p className="mt-4 text-slate-400">
              เติมเพชร Free Fire ระบบอัตโนมัติ
              ได้รับภายใน 1–5 นาทีหลังชำระเงิน
            </p>

            {/* ราคา */}
            <div className="mt-6 rounded-2xl border border-cyan-500/10 bg-slate-950 p-5">
              <p className="text-sm text-slate-400">ราคาแพ็ก</p>
              <p className="text-5xl font-black text-cyan-400">
                ฿{selectedPackage.price.toLocaleString()}
              </p>
            </div>

            {/* เลือกแพ็กแบบรูป */}
            <div className="mt-8">
              <label className="mb-3 block text-lg font-bold">
                เลือกแพ็กเพชร
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {diamondPackages.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => handleSelectPackage(pkg)}
                    className={`overflow-hidden rounded-2xl border transition-all ${
                      selectedPackage.id === pkg.id
                        ? "border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/20"
                        : "border-slate-700 bg-slate-950 hover:border-cyan-500/40"
                    }`}
                  >
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="h-24 w-full object-cover"
                    />

                    <div className="p-3 text-center">
                      <p className="text-sm font-bold">
                        {pkg.diamonds.toLocaleString()} เพชร
                      </p>
                      <p className="mt-1 font-black text-cyan-400">
                        ฿{pkg.price.toLocaleString()}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* UID */}
            <div className="mt-6">
              <label className="mb-2 block font-semibold">
                UID หรือข้อมูลที่ใช้เติมเกม
              </label>

              <input
                type="text"
                value={playerUid}
                onChange={(e) => setPlayerUid(e.target.value)}
                placeholder="กรอก UID"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 text-white outline-none focus:border-cyan-400"
              />
            </div>

            {/* จำนวน */}
            <div className="mt-4">
              <label className="mb-2 block font-semibold">
                จำนวน
              </label>

              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, Number(e.target.value)))
                }
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 text-white outline-none focus:border-cyan-400"
              />
            </div>

            {/* รวมทั้งหมด */}
            <div className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/10 p-5">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">
                  รวมทั้งหมด
                </span>
                <span className="text-4xl font-black text-green-400">
                  ฿{totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            {/* ปุ่ม */}
            <div className="mt-6 space-y-4">
              <button
                onClick={handleBuyNow}
                className="w-full rounded-2xl bg-cyan-500 py-4 text-xl font-bold text-black transition hover:scale-[1.02] hover:bg-cyan-400"
              >
                ซื้อสินค้า
              </button>

              <button
                onClick={handleAddToCart}
                className="w-full rounded-2xl border border-slate-700 py-4 text-xl font-semibold text-white transition hover:border-cyan-400 hover:bg-slate-800"
              >
                เพิ่มลงตะกร้า
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}