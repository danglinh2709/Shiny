import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import HomePage from "../pages/Home/HomePage.jsx";

function About() {
  return <div>Về chúng tôi</div>;
}
function Products() {
  return <div>Sản phẩm</div>;
}
function Account() {
  return <div>Tài khoản</div>;
}
function CartPage() {
  return <div>Giỏ hàng</div>;
}
function Search() {
  return <div>Kết quả tìm kiếm</div>;
}

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ve-chung-toi/*" element={<About />} />
        <Route path="/san-pham/*" element={<Products />} />
        <Route path="/tai-khoan" element={<Account />} />
        <Route path="/gio-hang" element={<CartPage />} />
        <Route path="/tim-kiem" element={<Search />} />
      </Routes>
    </MainLayout>
  );
}
