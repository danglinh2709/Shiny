import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import CartDrawer from "./CartDrawer";
import "./NavBar.css";

function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const [hide, setHide] = useState(false);

  // scroll detect
  useEffect(() => {
    let lastScrollTop = 0;
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      if (scrollTop > lastScrollTop + 10) {
        // lướt xuống
        setHide(true);
      } else if (scrollTop < lastScrollTop - 10) {
        // lướt lên
        setHide(false);
      }
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartItems = [];

  // DROPDOWN "Sản phẩm" – chỉ cần state cho cấp 2–3
  const [activeMain, setActiveMain] = useState(null); // "Gọng kính" | "Tròng kính" | "Áp tròng"
  const [activeSub, setActiveSub] = useState(null); // id loại

  // Dữ liệu demo – thay bằng data thật của bạn
  const PRODUCT_DATA = {
    "Gọng kính": [
      { id: "g1", name: "Gọng vuông" },
      { id: "g2", name: "Gọng tròn" },
      { id: "g3", name: "Gọng mắt mèo" },
      { id: "g4", name: "Gọng chữ nhật" },
      { id: "g5", name: "Gọng bướm" },
      { id: "g6", name: "Gọng browline" },
      { id: "g7", name: "Gọng wayfarer" },
      { id: "g9", name: "Gọng oval" },
      { id: "g10", name: "Gọng đa giác (geometric)" },
      { id: "g11", name: "Gọng không viền (rimless)" },
      { id: "g12", name: "Gọng nửa viền (half-rim)" },
      { id: "g13", name: "Gọng trẻ em" },
    ],

    "Tròng kính": [
      { id: "t1", name: "Tròng cận (single vision)" },
      { id: "t2", name: "Đa tròng (progressive)" },
      { id: "t3", name: "Chống ánh xanh (BlueCut)" },
      { id: "t4", name: "Đổi màu (photochromic)" },
      { id: "t5", name: "UV420/UV400" },
      { id: "t6", name: "Chống chói (AR)" },
      { id: "t7", name: "Chống trầy (HC)" },
      { id: "t8", name: "Aspheric mỏng" },
      { id: "t9", name: "Polycarbonate" },
      { id: "t10", name: "Trivex" },
      { id: "t11", name: "Chiết suất 1.61" },
      { id: "t12", name: "Chiết suất 1.67" },
    ],

    "Áp tròng": [
      { id: "a1", name: "Trong suốt dùng ngày (daily)" },
      { id: "a2", name: "Trong suốt dùng tháng (monthly)" },
      { id: "a3", name: "Toric cho loạn thị" },
      { id: "a4", name: "Đa tròng (multifocal)" },
      { id: "a5", name: "Màu Hazel" },
      { id: "a6", name: "Màu Gray" },
      { id: "a7", name: "Màu Brown" },
      { id: "a8", name: "Màu Blue" },
      { id: "a9", name: "Màu Green" },
      { id: "a10", name: "Circle lens (mở tròng)" },
      { id: "a11", name: "Dưỡng ẩm cao (≥55%)" },
      { id: "a12", name: "Cho mắt nhạy cảm" },
      { id: "a13", name: "Silicone hydrogel" },
      { id: "a14", name: "Dài ngày (bi-weekly)" },
    ],
  };
  const PRODUCT_IMAGES = {
    g1: ["/img/gong/2.jpg"],

    g2: ["/img/gong/1.jpg"],
    g3: ["/img/gong/3.jpg"],

    t1: ["./img/trong/1.jpg"],
    t2: ["./img/trong/2.jpg"],
    t3: ["./img/trong/3.jpg"],
    a1: ["/img/aptrong/trongsuot-1.jpg"],
    a2: ["/img/aptrong/doimau-1.jpg"],
  };

  const navigate = useNavigate();

  // SEARCH
  const onSubmitSearch = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q")?.toString().trim();
    if (q) navigate(`/tim-kiem?q=${encodeURIComponent(q)}`);
  };

  // DROPDOWN "Về chúng tôi"
  const [aboutOpen, setAboutOpen] = useState(false);
  const aboutRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target)) {
        setAboutOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setAboutOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      window.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <>
      <nav className={`navbar ${hide ? "navbar--hidden" : ""}`}>
        {/* trái */}
        <div className="navbar-left">
          <Link to="/" className="brand">
            <img
              src="/img/logoband.png"
              alt="SHINY logo"
              className="brand-logo"
            />
            <span className="nav-brand">SHINY</span>
          </Link>

          <div className="navbar-left-bonus">
            {/* ABOUT: dropdown */}
            <div
              className={"dropdown " + (aboutOpen ? "open" : "")}
              ref={aboutRef}
            >
              <button
                className={
                  "navbar-item dropdown-trigger" + (aboutOpen ? " active" : "")
                }
                aria-haspopup="menu"
                aria-expanded={aboutOpen}
                onClick={() => setAboutOpen((s) => !s)}
                onMouseEnter={() => setAboutOpen(true)} // mở khi hover
              >
                {" "}
                {"Về\u00A0chúng\u00A0tôi"}
                <span className="chev" aria-hidden>
                  ▾
                </span>
              </button>

              <div
                className="dropdown-menu"
                role="menu"
                onMouseLeave={() => setAboutOpen(false)}
              >
                <NavLink
                  className="dropdown-item"
                  to="/ve-chung-toi/lich-su"
                  onClick={() => setAboutOpen(false)}
                >
                  Lịch sử
                </NavLink>
                <NavLink
                  className="dropdown-item"
                  to="/ve-chung-toi/blog"
                  onClick={() => setAboutOpen(false)}
                >
                  Blog / SEO
                </NavLink>
                <NavLink
                  className="dropdown-item"
                  to="/ve-chung-toi/huong-dan"
                  onClick={() => setAboutOpen(false)}
                >
                  Hướng dẫn mua hàng – giao hàng
                </NavLink>
                <NavLink
                  className="dropdown-item"
                  to="/ve-chung-toi/bao-hanh-doi-tra"
                  onClick={() => setAboutOpen(false)}
                >
                  Quy định bảo hành – đổi trả
                </NavLink>
                <NavLink
                  className="dropdown-item"
                  to="/ve-chung-toi/chinh-sach"
                  onClick={() => setAboutOpen(false)}
                >
                  Chính sách
                </NavLink>
              </div>
            </div>

            {/* SẢN PHẨM: hover mở khối lớn; click mới hiện cột 2/3 */}
            <div
              className="dropdown product-mega"
              onMouseLeave={() => {
                setActiveMain(null);
                setActiveSub(null);
              }}
            >
              <div className="navbar-item dropdown-trigger">
                {"Sản\u00A0phẩm"} <span className="chev">▾</span>
              </div>

              {/* Khối mega hiện ngay khi hover */}
              <div className="mega-wrap">
                {/* CỘT 1: Nhóm (hiện sẵn) */}
                <div className="mega-col col-1">
                  <div className="mega-title">Danh mục</div>
                  {Object.keys(PRODUCT_DATA).map((main) => (
                    <button
                      key={main}
                      className={
                        "mega-item btnlike" +
                        (activeMain === main ? " active" : "")
                      }
                      type="button"
                      onClick={() => {
                        setActiveMain(main);
                        setActiveSub(null);
                      }}
                    >
                      {main}
                    </button>
                  ))}
                </div>

                {/* CỘT 2: Loại (chỉ hiển thị sau khi click cột 1) */}
                <div
                  className={
                    "mega-col col-2 " + (activeMain ? "entered" : "hidden")
                  }
                >
                  <div className="mega-title">
                    {activeMain || "Chọn danh mục"}
                  </div>
                  {activeMain &&
                    PRODUCT_DATA[activeMain].map((sub) => (
                      <button
                        key={sub.id}
                        className={
                          "mega-item btnlike" +
                          (activeSub === sub.id ? " active" : "")
                        }
                        type="button"
                        onClick={() => setActiveSub(sub.id)}
                      >
                        {sub.name}
                      </button>
                    ))}
                  {!activeMain && (
                    <div className="mega-hint">
                      Click danh mục để xem các loại
                    </div>
                  )}
                </div>

                {/* CỘT 3: Ảnh (chỉ hiển thị sau khi click cột 2) */}
                <div
                  className={
                    "mega-col col-3 " + (activeSub ? "entered" : "hidden")
                  }
                >
                  <div className="mega-title">Hình ảnh</div>
                  {activeSub ? (
                    <div className="image-grid grid-compact">
                      {(PRODUCT_IMAGES[activeSub] || []).map((src, i) => (
                        <Link
                          to={`/san-pham/${activeSub}`}
                          key={i}
                          className="image-card"
                        >
                          <img src={src} alt="" />
                        </Link>
                      ))}
                      {(!PRODUCT_IMAGES[activeSub] ||
                        PRODUCT_IMAGES[activeSub].length === 0) && (
                        <div className="mega-hint">Chưa có ảnh demo</div>
                      )}
                    </div>
                  ) : (
                    <div className="mega-hint">Click loại để xem ảnh</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* giữa */}
        <div className="navbar-center">
          <form className="search" onSubmit={onSubmitSearch}>
            <input
              name="q"
              className="search-input"
              placeholder="Tìm kiếm sản phẩm..."
            />
            <button className="search-btn" type="submit">
              Tìm
            </button>
          </form>
        </div>

        {/* phải */}
        <div className="navbar-right">
          <button
            className="navbar-item btn-iconlike"
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Mở giỏ hàng"
          >
            <i className="fa-solid fa-cart-shopping" />
            <span> Giỏ hàng</span>
          </button>

          <NavLink
            className={({ isActive }) =>
              "navbar-item" + (isActive ? " active" : "")
            }
            to="/tai-khoan"
          >
            <i className="fa-solid fa-user" />
            <span> Tài khoản</span>
          </NavLink>
        </div>
      </nav>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
      />
    </>
  );
}

export default Navbar;
