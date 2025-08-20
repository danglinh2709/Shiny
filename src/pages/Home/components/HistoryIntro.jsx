import { useEffect, useRef } from "react";
import "./HistoryIntro.css";

export default function HistoryIntro() {
  const boxRef = useRef(null);

  // hiệu ứng hiện khi cuộn tới
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="history" id="lich-su-ra-doi">
      <div className="history__inner" ref={boxRef}>
        <span className="history__badge">LỊCH SỬ RA ĐỜI</span>
        <h2 className="history__title">Thương hiệu Mắt Kính SHINY</h2>

        <span className="history-logan">
          An toàn cho mắt - Thời trang cho phong{" "}
        </span>

        <p className="history__text">
          Thương hiệu Mắt Kính SHINY ra đời trong bối cảnh thương mại điện tử
          Việt Nam phát triển mạnh mẽ, khi hành vi mua sắm trực tuyến trở thành
          xu hướng phổ biến và nhu cầu về kính vừa bảo vệ thị lực vừa mang tính
          thời trang ngày càng cao. Xuất phát từ thực trạng tỷ lệ cận thị gia
          tăng ở học sinh – sinh viên, nhân viên văn phòng và sự thay đổi trong
          cách nhìn nhận kính mắt như một phụ kiện thể hiện cá tính, SHINY được
          hình thành với định hướng “online-first”.
        </p>

        <p className="history__text">
          Thương hiệu ứng dụng công nghệ <strong>AR</strong> (thử kính trực
          tuyến) và <strong>AI</strong> (gợi ý sản phẩm cá nhân hóa) để khắc
          phục rào cản khi mua sắm online. Với tên gọi mang ý nghĩa “sáng lấp
          lánh, tỏa sáng”, SHINY hướng tới hình ảnh trẻ trung, hiện đại và đáng
          tin cậy, giúp khách hàng vừa nhìn rõ hơn vừa tự tin thể hiện phong
          cách sống.
        </p>
      </div>
    </section>
  );
}
