// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

// ===== Front Store Pages =====
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import PaymentPage from "./pages/PaymentPage";

// ===== Admin Pages =====
import Admin from "./admin/Admin";
import Products from "./admin/Products";
import AdminOrders from "./admin/Orders";
import Codes from "./admin/Codes";
import Users from "./admin/Users";
import Settings from "./admin/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* =========================
            Front Store Routes
        ========================== */}
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/payment" element={<PaymentPage />} /> 
        {/* =========================
            Admin Routes
        ========================== */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/codes" element={<Codes />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;