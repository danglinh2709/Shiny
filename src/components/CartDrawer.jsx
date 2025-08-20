import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import "./CartDrawer.css";

export default function CartDrawer({ open, onClose, items = [] }) {
  const panelRef = useRef(null);

  // Tính tổng tiền (VND)
  const total = useMemo(() => {
    const sum = items.reduce((s, it) => s + (it.price || 0) * (it.qty || 1), 0);
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(sum);
  }, [items]);

  // ESC để đóng
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  // Focus vào panel khi mở + khóa scroll nền
  useEffect(() => {
    if (open) {
      panelRef.current?.focus();
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <div className={`cart-layer ${open ? "open" : ""}`} aria-hidden={!open}>
      {/* Nền tối */}
      <div className="cart-backdrop" onClick={onClose} />

      {/* Panel bên phải */}
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
        ref={panelRef}
      >
        <header className="cart-header">
          <h2 id="cart-title">Giỏ hàng</h2>
          <button
            className="cart-close"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
          >
            ×
          </button>
        </header>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p>Hiện chưa có sản phẩm</p>
            </div>
          ) : (
            <ul className="cart-list">
              {items.map((it) => (
                <li key={it.id} className="cart-item">
                  <img src={it.thumb} alt={it.name} />
                  <div className="ci-info">
                    <div className="ci-name">{it.name}</div>
                    <div className="ci-meta">
                      <span className="ci-qty">x{it.qty}</span>
                      <span className="ci-price">
                        {new Intl.NumberFormat("vi-VN", {
                          style: "currency",
                          currency: "VND",
                        }).format((it.price || 0) * (it.qty || 1))}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="cart-divider" />

        <footer className="cart-footer">
          <div className="cart-total">
            <span>Tổng tiền</span>
            <strong>{items.length ? total : "0"}</strong>
          </div>
          <div className="cart-actions">
            <Link to="/gio-hang" className="btn btn-outline" onClick={onClose}>
              Xem giỏ hàng
            </Link>
            <Link
              to="/thanh-toan"
              className={`btn btn-primary ${
                items.length === 0 ? "btn-disabled" : ""
              }`}
              onClick={onClose}
              aria-disabled={items.length === 0}
              tabIndex={items.length === 0 ? -1 : 0}
            >
              Thanh toán
            </Link>
          </div>
        </footer>
      </aside>
    </div>
  );
}
