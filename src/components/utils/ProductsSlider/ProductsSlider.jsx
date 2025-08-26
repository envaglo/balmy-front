"use client";
import Slider from "react-slick";
import "./ProductSlider.css"
import Link from "next/link";
import ProductCard from "../ProductCard/ProductCard";
import { useMainContext } from "@/Context/MainContext";
const ProductsSlider = ({ title,buttonText, products, link }) => {
    const settings = {
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 6,
    dots: true,
    responsive: [
      {
        breakpoint: 1600,
        settings: { slidesToShow: 5, slidesToScroll: 5 },
      },
      {
        breakpoint: 1500,
        settings: { slidesToShow: 4, slidesToScroll: 4 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3, slidesToScroll: 3 },
      },
      {
        breakpoint: 730,
        settings: { slidesToShow: 3, slidesToScroll: 3 },
      },
      // Small screens: show 2 and center them
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          centerMode: true,
          centerPadding: "0px",
          arrows: false,
        },
      },
    ],
  };

  return (
     <div className="carousel-3 mt-3">
      <h4 className="text-right text-sm md:text-lg font-semibold pr-2 mb-1 text-blackColor">
        {title}
      </h4>

      <Slider {...settings}>
        {products.map((product, index) => (
          <div key={product?.id ?? index} className="px-1">
            <ProductCard index={index} product={product} type="" />
          </div>
        ))}
      </Slider>

      <Link
        href={`/products/${link}`}
        className="text-darkOrange ml-3 block w-fit rounded-lg text-sm md:text-base underline"
      >
        {buttonText}
      </Link>
    </div>
  );
};

export default ProductsSlider;
