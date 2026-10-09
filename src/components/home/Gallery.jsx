

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

const galleryItems = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=90",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="overflow-hidden bg-ivory py-16 sm:py-20 lg:py-24"
    >

      {/* Minimal Header */}
      <div className="container mb-10 sm:mb-12 lg:mb-14">

        <p className="text-eyebrow uppercase text-muted">
          BRIQUE · Gallery
        </p>

        <h2 className="mt-3 font-heading text-4xl text-espresso sm:text-5xl lg:text-6xl">
          Sweet moments.
        </h2>

      </div>

      {/* Continuous Slider */}
      <Swiper
        modules={[Autoplay, FreeMode]}
        loop={true}
        freeMode={{
          enabled: true,
          momentum: false,
        }}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
        speed={7500}
        slidesPerView={1.5}
        spaceBetween={12}
        allowTouchMove={true}
        grabCursor={true}
        breakpoints={{
          480: {
            slidesPerView: 2,
            spaceBetween: 14,
          },

          640: {
            slidesPerView: 2.5,
            spaceBetween: 16,
          },

          768: {
            slidesPerView: 3,
            spaceBetween: 18,
          },

          1024: {
            slidesPerView: 4,
            spaceBetween: 20,
          },

          1280: {
            slidesPerView: 4.5,
            spaceBetween: 24,
          },
        }}
        className="brique-gallery"
      >

        {galleryItems.map((item) => (
          <SwiperSlide key={item.id}>

            <div className="aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-cream">

              <img
                src={item.image}
                alt="BRIQUE Artisan Bakery"
                loading="lazy"
                className="h-full w-full object-cover"
              />

            </div>

          </SwiperSlide>
        ))}

      </Swiper>

    </section>
  );
}