"use client";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/autoplay";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <div className="hero-section p-3 lg:px-10 lg:py-5 flex justify-center relative aspect-[2/1.8] sm:aspect-[3/1.8] lg:aspect-[3/1.5] xl:aspect-[4.6/1.8]">
      <video
        src="/videos/video.mp4"
        className="rounded-xl lg:rounded-3xl w-full h-full object-cover"
        autoPlay
        muted
        loop
      ></video>

      <div className="absolute bottom-[30%] left-[10%] flex justify-start items-end">
        <h2 className="text-xl sm:text-2xl font-bold text-secondColor">
          خطوات بسيطة تأخذك إلى عالمً ساحر
        </h2>
      </div>
    </div>
  );
}
