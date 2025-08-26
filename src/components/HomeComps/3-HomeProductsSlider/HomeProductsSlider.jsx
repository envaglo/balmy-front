"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import ProductCard from "@/components/utils/ProductCard/ProductCard";

export default function HomeProductsSlider({ productsData }) {
  
  return (
    <div className="global-slider">
      <Swiper
        slidesPerView={4}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          1024: {
            slidesPerView: 4,
          },
          767: {
            slidesPerView: 3,
          },
          300: {
            slidesPerView: 1.5,
          },
        }}
        modules={[Pagination]}
        className="mySwiper products-slider p-10 lg:max-w-[80%] m-auto mb-[100px]"
      >
        {productsData.map((product, index) => (
          <SwiperSlide key={index} className="overflow-hidden">
            <ProductCard key={index} index={index} product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
