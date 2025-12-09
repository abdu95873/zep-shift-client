import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Awlad Hossin",
    role: "Senior Product Designer",
    text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Rasel Ahamed",
    role: "CTO",
    text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    avatar: "https://i.pravatar.cc/100?img=30",
  },
   {
    name: "Rasel Ahamed 02",
    role: "CTO",
    text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    avatar: "https://i.pravatar.cc/100?img=30",
  },
  {
    name: "Nasir Uddin",
    role: "CEO",
    text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    avatar: "https://i.pravatar.cc/100?img=50",
  },
   {
    name: "Nasir Uddin 02",
    role: "CEO",
    text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
    avatar: "https://i.pravatar.cc/100?img=50",
  },
];

const TestimonialSection = () => {
  return (
    <div className="py-20 bg-[#F8FBFA]">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <img
          src="/src/assets/customer-top.png"
          alt=""
          className="mx-auto mb-4"
        />
        <h2 className="text-3xl md:text-4xl font-bold text-[#03373D]">
          What our customers are saying
        </h2>
        <p className="text-gray-600 mt-3">
          Enhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce pain, and strengthen your body
          with ease!
        </p>
      </div>

      {/* Slider */}
      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={3}
        spaceBetween={30}
        centeredSlides={true}
        loop={true}
        navigation={{
          nextEl: ".btn-next",
          prevEl: ".btn-prev",
        }}
        pagination={{
          clickable: true,
          el: ".custom-pagination",
        }}
        className="max-w-6xl mx-auto mySwiper"
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((t, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white p-8 shadow-md rounded-2xl text-center border border-gray-100">
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                “{t.text}”
              </p>

              <hr className="border-dashed mb-6" />

              <div className="flex items-center justify-center gap-4">
                <img
                  src={t.avatar}
                  className="w-12 h-12 rounded-full"
                  alt="avatar"
                />
                <div className="text-left">
                  <h4 className="font-bold text-[#03373D]">{t.name}</h4>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Slider Controls */}
      <div className="flex justify-center items-center mt-6 gap-4 ">
        <button className="btn-prev w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-[#8EC634] duration-300">
          ←
        </button>

        <div className="custom-pagination flex gap-2 justify-center items-center w-full max-w-28"></div>


        <button className="btn-next w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-[#8EC634] duration-300">
          →
        </button>
      </div>

      {/* Center Slide Styling */}
      <style jsx>{`
        .mySwiper .swiper-slide {
          filter: blur(2px);
          transform: scale(0.85);
          opacity: 0.6;
          transition: all 0.3s;
        }
        .mySwiper .swiper-slide.swiper-slide-active {
          filter: blur(0);
          transform: scale(1);
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default TestimonialSection;
