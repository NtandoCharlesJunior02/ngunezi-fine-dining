import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const images = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200",
  "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200",
  "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200",
];

function Gallery() {
  return (
    <section id="gallery" className="bg-[#111] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[5px] text-yellow-500">
            Gallery
          </p>

          <h2
            className="text-5xl font-bold mt-4"
            style={{ fontFamily: "Playfair Display" }}
          >
            Our Catering Moments
          </h2>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          loop={true}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <img
                src={image}
                alt=""
                className="w-full h-[550px] object-cover rounded-3xl"
              />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}

export default Gallery;