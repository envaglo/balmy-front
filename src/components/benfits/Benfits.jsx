"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode, Pagination } from "swiper/modules";
import { TbArrowBack } from "react-icons/tb";
import { MdOutlineLocalShipping } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
import { PiSealCheck } from "react-icons/pi";
import "./Benfits.css";
export default function App() {
  let benfits = [
    {
      icon: <TbArrowBack className="text-4xl" />,
      h2: "الاستبدال و الاسترجاع",
      p: "تقدر تسترجع أو تستبدل خلال 14 يوم بدون قلق",
    },
    {
      icon: <MdOutlineLocalShipping className="text-4xl" />,
      h2: "   شحن مجاني",
      p: " شحن مجاني لطلباتك فوق 499 ريال",
    },
    {
      icon: <BiSupport className="text-4xl" />,
      h2: " معك لحظة بلحظة",
      p: " خدمة عملاء متواصلة - تواصل معنا 24/7",
    },
    {
      icon: <PiSealCheck className="text-4xl" />,
      h2: "عضويتك ذهب",
      p: ".خصومات ونقاط حصرية بانتظارك",
    },
  ];
  return (
    <>
      <Swiper
        spaceBetween={20}
        freeMode={true}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[FreeMode, Pagination]}
        className="benfits mySwiper pb-10 pt-10  mx-auto mb-4"
        breakpoints={{
          1000: { slidesPerView: 4, spaceBetween: 20 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          480: { slidesPerView: 2, spaceBetween: 15 },
          0: { slidesPerView: 1 },
        }}
      >
        {benfits.map((benfit, index) => {
          return (
            <SwiperSlide key={index} className="flex flex-col justify-center ">
              <div className="flex justify-center">{benfit.icon}</div>
              <div>
                <h2 className="text-center text-sm md:text-md lg:text-[20px] mt-2">
                  {" "}
                  {benfit.h2}
                </h2>
                <p className="text-center text-secondary mt-2 text-sm md:text-lg">
                  {" "}
                  {benfit.p}
                </p>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
}
