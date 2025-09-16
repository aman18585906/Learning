// components/CustomSlider.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const images = [
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
  "/gitext/img1.jpg",
  "/gitext/img2.jpg",
];

export default function CustomSlider() {
  return (
    <div>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={5}
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        speed={9000}
        freeMode={true}
        freeModeMomentum={false}
        breakpoints={{
          320: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        }}
        className="my-5 pb-4"
      >
        {images.map((img, idx) => (
          <SwiperSlide key={idx}>
            <img
              src={img}
              alt={`Slide ${idx}`}
              className="img-fluid rounded-4 border-1"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
