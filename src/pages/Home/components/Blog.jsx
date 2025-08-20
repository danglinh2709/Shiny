import "./Blog.css";

export default function Benefit() {
  const posts = [
    {
      id: 1,
      title: "Kính áp tròng là gì? Cách sử dụng an toàn",
      image:
        "https://file.hstatic.net/1000096196/file/cac-thuong-hieu-mat-kinh-noi-tieng-the-gioi-2_2454497eaddc469bb55faa48fd5e2214_grande.jpg",
      date: "08/18/2025",
      link: "#",
    },
    {
      id: 2,
      title: "Có nên đeo kính chống ánh sáng xanh?",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT85zGvo4hQOxX_xQc9NCd7yxB5QvwjooXIsA&s",
      date: "08/19/2025",
      link: "#",
    },
    {
      id: 3,
      title: "Hướng dẫn chọn gọng kính phù hợp với khuôn mặt",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF4krgsvT32-c6QRxKQqi1BBNJqw6HdjtL7g&s",
      date: "08/20/2025",
      link: "#",
    },

    {
      id: 5,
      title: "5 mẹo nhỏ giúp đeo kính lâu không bị mỏi mắt",
      image:
        "data:image/jpeg;base64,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",
      date: "08/22/2025",
      link: "#",
    },
    {
      id: 6,
      title: "Xu hướng kính thời trang hot nhất 2025",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXCs2k6Tm4iGTf4kGMIWhHbygvugOjGe81nA&s",
      date: "08/23/2025",
      link: "#",
    },
    {
      id: 4,
      title: "Cách bảo quản kính áp tròng để tránh hư hỏng",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNkRpcR8SDfKFwYEU2TqdAubP8wyfiYwG8Lw&s",
      date: "08/21/2025",
      link: "#",
    },
  ];

  return (
    <section className="blog-share">
      <div className="blog-left">
        <h1>
          SHINY <span>Blog & Share</span>
        </h1>
        <button className="blog-btn">XEM TẤT CẢ</button>
      </div>

      <div className="blog-right">
        {posts.map((p) => (
          <article key={p.id} className="blog-item">
            <div className="blog-image">
              <img src={p.image} alt={p.title} />
              <div className="blog-content">
                <p className="blog-date">Blog • {p.date}</p>
                <h3 className="blog-title-text">{p.title}</h3>
                <a href={p.link} className="blog-link">
                  Đọc tiếp →
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
