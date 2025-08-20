import { useState } from "react";
import "./FeaturedProducts.css";
import VirtualTryOn from "./VirtualTryOn";

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("intro");
  const [selectedGlasses, setSelectedGlasses] = useState(null);

  // Dữ liệu mẫu
  const products = {
    gongkinh: [
      {
        id: 1,
        name: "Gọng kính Titan dáng vuông",
        price: "1.200.000đ",
        imageFront: "./img/gong/1.jpg",
        imageTilt: "./img/gong/1.1.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
      {
        id: 2,
        name: "Gọng kính Acetate thời trang",
        price: "980.000đ",
        imageFront: "/img/gong/2.jpg",
        imageTilt: "/img/gong/2.2.jpg",
        rating: "⭐⭐⭐⭐⭐",
      },
      {
        id: 3,
        name: "Gọng kính kim loại dáng tròn",
        price: "1.500.000đ",
        imageFront: "/img/gong/3.jpg",
        imageTilt: "/img/gong/3.3.jpg",
        rating: "⭐⭐⭐☆☆",
      },
      {
        id: 4,
        name: "Gọng kính nửa viền unisex",
        price: "1.300.000đ",
        imageFront: "/img/gong/4.jpg",
        imageTilt: "/img/gong/4.4.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
      {
        id: 5,
        name: "Gọng kính vuông bản to",
        price: "1.100.000đ",
        imageFront: "/img/gong/5.jpg",
        imageTilt: "/img/gong/5.5.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
      {
        id: 6,
        name: "Gọng kính nhựa dẻo siêu nhẹ",
        price: "950.000đ",
        imageFront: "/img/gong/8.jpg",
        imageTilt: "/img/gong/8.8.jpg",
        rating: "⭐⭐⭐⭐⭐",
      },
      {
        id: 7,
        name: "Gọng kính pilot cổ điển",
        price: "1.400.000đ",
        imageFront: "/img/gong/12.jpg",
        imageTilt: "/img/gong/12.12.jpg",
        rating: "⭐⭐⭐☆☆",
      },
      {
        id: 8,
        name: "Gọng kính mắt mèo nữ tính",
        price: "1.250.000đ",
        imageFront: "/img/gong/11.jpg",
        imageTilt: "/img/gong/2.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
    ],
    trongkinh: [
      {
        id: 1,
        name: "Tròng kính chống ánh sáng xanh",
        price: "500.000đ",
        imageFront: "/img/trong1-front.jpg",
        imageTilt: "/img/trong1-tilt.jpg",
        rating: "⭐⭐⭐⭐⭐",
      },
      {
        id: 2,
        name: "Tròng kính cắt ánh sáng xanh cao cấp",
        price: "650.000đ",
        imageFront: "/img/trong2-front.jpg",
        imageTilt: "/img/trong2-tilt.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
      {
        id: 3,
        name: "Tròng kính chống UV400",
        price: "720.000đ",
        imageFront: "/img/trong3-front.jpg",
        imageTilt: "/img/trong3-tilt.jpg",
        rating: "⭐⭐⭐⭐⭐",
      },
      {
        id: 4,
        name: "Tròng kính chống lóa lái xe",
        price: "800.000đ",
        imageFront: "/img/trong4-front.jpg",
        imageTilt: "/img/trong4-tilt.jpg",
        rating: "⭐⭐⭐☆☆",
      },
      {
        id: 5,
        name: "Tròng kính đổi màu thông minh",
        price: "950.000đ",
        imageFront: "/img/trong5-front.jpg",
        imageTilt: "/img/trong5-tilt.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
      {
        id: 6,
        name: "Tròng kính siêu mỏng 1.67",
        price: "1.200.000đ",
        imageFront: "/img/trong6-front.jpg",
        imageTilt: "/img/trong6-tilt.jpg",
        rating: "⭐⭐⭐⭐⭐",
      },
      {
        id: 7,
        name: "Tròng kính chống xước cao cấp",
        price: "1.350.000đ",
        imageFront: "/img/trong7-front.jpg",
        imageTilt: "/img/trong7-tilt.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
      {
        id: 8,
        name: "Tròng kính chiết suất cao 1.74",
        price: "1.500.000đ",
        imageFront: "/img/trong8-front.jpg",
        imageTilt: "/img/trong8-tilt.jpg",
        rating: "⭐⭐⭐☆☆",
      },
    ],
    aptrong: [
      {
        id: 1,
        name: "Áp tròng tự nhiên nâu tây",
        price: "300.000đ",
        imageFront: "/img/ap1-front.jpg",
        imageTilt: "/img/ap1-tilt.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
      {
        id: 2,
        name: "Áp tròng trong suốt",
        price: "350.000đ",
        imageFront: "/img/ap2-front.jpg",
        imageTilt: "/img/ap2-tilt.jpg",
        rating: "⭐⭐⭐⭐⭐",
      },
      {
        id: 3,
        name: "Áp tròng nâu hạt dẻ",
        price: "400.000đ",
        imageFront: "/img/ap3-front.jpg",
        imageTilt: "/img/ap3-tilt.jpg",
        rating: "⭐⭐⭐☆☆",
      },
      {
        id: 4,
        name: "Áp tròng xám khói",
        price: "420.000đ",
        imageFront: "/img/ap4-front.jpg",
        imageTilt: "/img/ap4-tilt.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
      {
        id: 5,
        name: "Áp tròng xanh dương",
        price: "500.000đ",
        imageFront: "/img/ap5-front.jpg",
        imageTilt: "/img/ap5-tilt.jpg",
        rating: "⭐⭐⭐⭐⭐",
      },
      {
        id: 6,
        name: "Áp tròng lens dẻo chống khô",
        price: "550.000đ",
        imageFront: "/img/ap6-front.jpg",
        imageTilt: "/img/ap6-tilt.jpg",
        rating: "⭐⭐⭐⭐☆",
      },
      {
        id: 7,
        name: "Áp tròng đen tự nhiên",
        price: "600.000đ",
        imageFront: "/img/ap7-front.jpg",
        imageTilt: "/img/ap7-tilt.jpg",
        rating: "⭐⭐⭐☆☆",
      },
      {
        id: 8,
        name: "Áp tròng xanh rêu",
        price: "650.000đ",
        imageFront: "/img/ap8-front.jpg",
        imageTilt: "/img/ap8-tilt.jpg",
        rating: "⭐⭐⭐⭐⭐",
      },
    ],
  };

  return (
    <section className="featured">
      {/* Tabs */}
      <div className="tabs">
        <button onClick={() => setActiveTab("intro")}>
          {" "}
          <span> Sản phẩm</span>
        </button>
        <button onClick={() => setActiveTab("gongkinh")} className="tabsbutton">
          → Gọng kính
        </button>
        <button
          onClick={() => setActiveTab("trongkinh")}
          className="tabsbutton"
        >
          → Tròng kính
        </button>
        <button onClick={() => setActiveTab("aptrong")} className="tabsbutton">
          {" "}
          → Áp tròng
        </button>
      </div>

      {/* Nội dung tab */}
      {activeTab === "intro" && (
        <div className="intro">
          <h3> Giá trị thiết kế - Chất lượng hoàn hảo</h3>
          <div className="intro-text">
            <span>Lợi ích & giá trị mang lại</span>
            <p>
              Mỗi chiếc kính Shiny được tạo ra để bảo vệ đôi mắt bạn một cách
              toàn diện. Tròng kính chống ánh sáng xanh giúp hạn chế mỏi mắt khi
              làm việc với máy tính, trong khi lớp phủ chống tia UV bảo vệ mắt
              khỏi ánh nắng gay gắt. Không chỉ vậy, việc đeo kính Shiny còn giúp
              bạn tự tin hơn trong giao tiếp và thể hiện phong cách cá nhân.
            </p>
          </div>

          <div className="intro-text">
            <span>Bằng chứng & cam kết</span>
            <p>
              Shiny cam kết mang đến cho khách hàng những sản phẩm chính hãng,
              đạt tiêu chuẩn chất lượng quốc tế. Hàng ngàn khách hàng đã tin
              tưởng và hài lòng với trải nghiệm mua sắm tại Shiny. Chúng tôi
              luôn lắng nghe và đồng hành để mang lại những chiếc kính tốt nhất
              cho đôi mắt của bạn.
            </p>
          </div>

          <div className="intro-text">
            <span>Khuyến mãi & ưu đãi</span>
            <p>
              Đặc biệt, khi mua kính tại Shiny trong tháng này, bạn sẽ nhận ngay
              ưu đãi giảm giá 20% cho tất cả các mẫu gọng kính và tròng kính.
              Ngoài ra, khách hàng còn được tặng kèm dịch vụ đo mắt miễn phí, hỗ
              trợ tư vấn chọn kính phù hợp và phiếu giảm giá cho lần mua tiếp
              theo.
            </p>
          </div>
          <img src="./img/banner.png" alt="Giới thiệu sản phẩm" />
        </div>
      )}

      {activeTab !== "intro" && (
        <div className="featured_grid">
          {products[activeTab].map((p) => (
            <div key={p.id} className="featured_item">
              <div className="image-container">
                <img src={p.imageFront} alt={p.name} className="front-img" />
                <img src={p.imageTilt} alt={p.name} className="tilt-img" />
              </div>
              <h3>{p.name}</h3>
              <p className="featured_price">{p.price}</p>
              <p className="featured_rating">{p.rating}</p>
              <div className="btn-group">
                <button
                  className="featured_btn"
                  onClick={() => setSelectedGlasses(p)}
                >
                  Thử kính mắt ảo
                </button>{" "}
                <button className="featured_btn">Xem ngay</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedGlasses && (
        <VirtualTryOn
          glasses={selectedGlasses}
          onClose={() => setSelectedGlasses(null)}
        />
      )}

      <button className="intro-btn">Xem thêm </button>
    </section>
  );
}
