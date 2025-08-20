import "../components/Benefit.css";

import { useEffect, useRef } from "react";

export default function Benefits() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll(".benefit"));

    // đánh dấu “trái / phải” theo vị trí: 0,2 = trái | 1,3 = phải
    const leftIdx = new Set([0, 2]);
    cards.forEach((el, i) => {
      el.dataset.side = leftIdx.has(i) ? "left" : "right";
      // delay: 2 ô trái vào trước (0s, .1s), sau đó 2 ô phải (.45s, .55s)
      const delay = leftIdx.has(i)
        ? i === 0
          ? 0
          : 0.1
        : i === 1
        ? 0.45
        : 0.55;
      el.style.setProperty("--delay", `${delay}s`);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            // chỉ chạy 1 lần
            io.unobserve(e.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.18, // thấy ~18% là khởi động
        rootMargin: "0px 0px -5% 0px",
      }
    );

    cards.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="benefits" ref={ref}>
      <div className="benefits__grid">
        <article className="benefit">
          <h4 className="benefit__title">GIAO HÀNG TOÀN QUỐC</h4>
          <p className="benefit__desc">
            <strong>Hồ Chí Minh:</strong> Từ 01–02 ngày
            <br />
            <strong>Tỉnh khác:</strong> Từ 02–03 ngày
          </p>
        </article>

        <article className="benefit">
          <h4 className="benefit__title">ĐO KHÁM MẮT MIỄN PHÍ</h4>
          <p className="benefit__desc">
            Đội ngũ KTV chuyên khoa khúc xạ, trang thiết bị hiện đại
          </p>
        </article>

        <article className="benefit">
          <h4 className="benefit__title">THỜI GIAN BẢO HÀNH</h4>
          <p className="benefit__desc">
            Bảo hành thị lực 30 ngày.
            <br />
            Bảo hành chính hãng gọng kính &amp; tròng kính đến 24 tháng (tùy
            thương hiệu).
          </p>
        </article>

        <article className="benefit">
          <h4 className="benefit__title">MIỄN PHÍ TRỌN ĐỜI</h4>
          <p className="benefit__desc">
            Miễn phí vệ sinh gọng, thay ve mũi, ốc vít, nắn chỉnh dáng kính.
          </p>
        </article>
      </div>
    </section>
  );
}
