import "./Footer.css";
import {
  FaFacebook,
  FaTiktok,
  FaYoutube,
  FaInstagram,
  FaShoppingBag,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="footer-follow">
          <p>Follow chúng mình để cập nhật mẫu kính mới nhất nha</p>
          <div className="footer-social">
            <a href="#">
              <FaFacebook />
            </a>
            <a href="#">
              <FaTiktok />
            </a>
            <a href="#">
              <FaYoutube />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaShoppingBag />
            </a>
          </div>
        </div>

        {/* Thanh đăng ký email */}
        <div className="footer-newsletter">
          <h3>ĐĂNG KÝ EMAIL</h3>
          <p>Để nhận những ưu đãi hấp dẫn từ Shiny</p>
          <form className="newsletter-form">
            <select name="gender">
              <option value="">Giới tính</option>
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
            </select>
            <input type="text" placeholder="Họ và tên" />
            <input type="email" placeholder="Email" />
            <button type="submit">Gửi</button>
          </form>
        </div>
      </div>

      {/* Thông tin chính */}
      <div className="footer-main">
        {/* Cột 1: Công ty */}
        <div className="footer-col company-info">
          <h4>CÔNG TY CỔ PHẦN SHINY THU DIỆU THỊNH PHÁT</h4>
          <p>Địa chỉ: 46 Mai Dịch, Cầu Giấy, Hà Nội</p>
          <p>Mon - Sun: 8:30 - 22:00</p>
          <p>Email: cskh@thudieudaiphat.com</p>
          <p>Hotline: 091 3833626</p>
          <img
            src="https://kinhmatlily.com/images/dangkybct.png"
            alt="Đã thông báo"
          />
        </div>

        {/* Cột 2: Google map */}
        <div className="footer-col map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.857063978731!2d105.780037!3d21.037963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab3b5f62cfb9%3A0xf1a7e8d671aa8a40!2sHanoi!5e0!3m2!1sen!2s!4v1628761223456"
            width="150%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="map"
          ></iframe>
        </div>

        <div className="footer-right">
          {/* Cột 3: Chính sách */}
          <div className="footer-col">
            <h4>Các chính sách</h4>
            <ul>
              <li>Khám mắt miễn phí</li>
              <li>Bảo hành</li>
              <li>Đổi trả</li>
              <li>Vận chuyển</li>
              <li>Thu cũ - Đổi mới</li>
              <li>Chính sách bảo mật</li>
            </ul>
          </div>

          {/* Cột 4: Sản phẩm */}
          <div className="footer-col">
            <h4>Sản phẩm</h4>
            <ul>
              <li>Cọng kính cận</li>
              <li>Kính râm</li>
              <li>Tròng kính</li>
              <li>Phụ kiện</li>
            </ul>
          </div>

          {/* Cột 5: Tin tức */}
          <div className="footer-col">
            <h4>Tin tức</h4>
            <ul>
              <li>Bảo vệ mắt</li>
              <li>Phong cách</li>
              <li>Sức khoẻ</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Dòng cuối */}
      <div className="footer-bottom">
        <p>Đại diện pháp luật: Phạm Thu Diệu. Ngày hoạt động: 08/08/2005</p>
      </div>
    </footer>
  );
}
