import React from "react";
import "./SectionBonus.css";

export default function SectionBonus() {
  return (
    <section className="section">
      {/* Tiêu đề Góc Lily */}
      <div className="section-header">
        <h2>GÓC SHINY</h2>
      </div>

      {/* 3 Box nội dung */}
      <div className="section-content">
        <div className="section-card">
          <img
            src="https://kinhmatlily.com/images/khoang-cach-dong-tu.jpg"
            alt="Kiểm tra đồng tử"
          />
          <div className="section-text">
            <h3>KIỂM TRA KHOẢNG CÁCH ĐỒNG TỬ</h3>
            <hr />
            <p>Hướng dẫn các bước đo PD tại nhà đơn giản và chính xác nhất</p>
            <button>XEM NGAY</button>
          </div>
        </div>

        <div className="section-card">
          <img
            src="https://kinhmatlily.com/images/he-thong-cua-hang.jpg"
            alt="Hệ thống cửa hàng"
          />
          <div className="section-text">
            <h3>HỆ THỐNG CỬA HÀNG</h3>
            <hr />
            <p>Kính phí hợp hệ thống cửa hàng uy tín trên toàn quốc</p>
            <button>XEM NGAY</button>
          </div>
        </div>

        <div className="section-card">
          <img
            src="https://kinhmatlily.com/images/chon-kinh-phu-hop.jpg"
            alt="Tìm kính phù hợp"
          />
          <div className="section-text">
            <h3>TÌM KÍNH PHÙ HỢP</h3>
            <hr />
            <p>Dễ dàng tìm chiếc kính ưng ý với bộ lọc thông minh của Lily</p>
            <button>XEM NGAY</button>
          </div>
        </div>
      </div>
    </section>
  );
}
