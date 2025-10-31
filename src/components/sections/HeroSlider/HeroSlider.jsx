import React, { use, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { useAuth } from "../../../context/AuthProvider";
import Loader from "../../shared/Loader";

function HeroSlider({ sliderData }) {
  const sliderInfo = use(sliderData);
  const { setLoading, loading } = useAuth();

  useEffect(() => {
    setLoading(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      {loading ? (
        <Loader setLoading={setLoading} />
      ) : (
        <div className="hero-slider-container w-full  relative overflow-hidden bg-base-200 rounded-2xl">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectFade]}
            spaceBetween={0} // No space between slides
            slidesPerView={1}
            effect={"fade"}
            navigation // Enable navigation arrows
            pagination={{ clickable: true }} // Enable clickable pagination dots
            autoplay={{
              delay: 5000,
              disableOnInteraction: true,
            }}
            loop={true}
            className="mySwiper w-full h-full"
          >
            {sliderInfo.map((slide, index) => (
              <SwiperSlide key={index} className="relative w-full h-full">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  <div className="absolute inset-0 bg-black opacity-20"></div>
                </div>

                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center p-6 text-white bg-opacity-50 w-5/12 ml-10">
                  <h2 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg leading-tight hidden md:block">
                    {slide.title}
                  </h2>
                  <p className="text-xl md:text-2xl mb-8 max-w-2xl drop-shadow-md hidden md:block">
                    {slide.description}
                  </p>
                  <a
                    href={slide.buttonLink}
                    className="btn btn-primary btn-lg shadow-xl hover:shadow-2xl transition-all duration-300 hidden md:block pt-1.5"
                  >
                    {slide.buttonText}
                  </a>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </>
  );
}

export default HeroSlider;
