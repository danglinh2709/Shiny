import { useEffect, useRef, useState } from "react";
import "./HeroFeatured.css";

const IMAGES = [
  "/img/gong/1.jpg",
  "/img/gong/2.jpg",
  "/img/gong/3.jpg",
  "/img/gong/4.jpg",
  "/img/gong/5.jpg",
  "/img/gong/6.jpg",
  "/img/gong/1.jpg",
  "/img/gong/2.jpg",
  "/img/gong/3.jpg",
  "/img/gong/4.jpg",
  "/img/gong/5.jpg",
  "/img/gong/6.jpg",
];

export default function HeroFeatured() {
  const [index, setIndex] = useState(0);
  const boxRef = useRef(null);
  const [ratio, setRatio] = useState(16 / 9); // tỉ lệ khung mặc định

  const goPrev = () => setIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
  const goNext = () => setIndex((i) => (i + 1) % IMAGES.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // drag đơn giản giữ nguyên của bạn (không dịch ảnh)
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    let startX = 0,
      isDown = false;

    const onDown = (e) => {
      isDown = true;
      startX = "touches" in e ? e.touches[0].clientX : e.clientX;
    };
    const onUp = (e) => {
      if (!isDown) return;
      isDown = false;
      const endX =
        "changedTouches" in e ? e.changedTouches[0].clientX : e.clientX;
      const dx = endX - startX;
      if (Math.abs(dx) > 40) dx > 0 ? goPrev() : goNext();
    };

    el.addEventListener("pointerdown", onDown, { passive: true });
    el.addEventListener("pointerup", onUp, { passive: true });
    el.addEventListener("pointercancel", onUp, { passive: true });
    el.addEventListener("touchstart", onDown, { passive: true });
    el.addEventListener("touchend", onUp, { passive: true });

    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("touchstart", onDown);
      el.removeEventListener("touchend", onUp);
    };
  }, []);

  // Khi ảnh tải xong → đặt tỉ lệ khung đúng theo ảnh
  const onImgLoad = (e) => {
    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
    if (w && h) setRatio(w / h);
  };

  return (
    <section className="feature">
      <div className="feature__inner">
        <h3 className="feature__heading">SẢN PHẨM · NỔI BẬT</h3>

        {/* ĐẶT CSS var --ratio để CSS dùng làm aspect-ratio */}
        <div
          className="feature__stage"
          ref={boxRef}
          style={{ "--ratio": ratio }}
          aria-live="polite"
        >
          <img
            key={index}
            src={IMAGES[index]}
            alt={`Ảnh ${index + 1}/${IMAGES.length}`}
            className="feature__img"
            onLoad={onImgLoad}
            draggable={false}
          />

          <div className="feature__nav">
            <button
              className="nav-btn prev"
              aria-label="Trước"
              onClick={goPrev}
            >
              <i className="fa-solid fa-angles-left" />
            </button>
            <button className="nav-btn next" aria-label="Sau" onClick={goNext}>
              <i className="fa-solid fa-angles-right" />
            </button>

            <div className="triple-chev" aria-hidden="true">
              <span>»»»</span>
            </div>
          </div>
        </div>

        <div className="feature__dots" role="tablist" aria-label="Chọn ảnh">
          {IMAGES.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === index}
              aria-label={`Ảnh ${i + 1}`}
              className={"dot" + (i === index ? " active" : "")}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
