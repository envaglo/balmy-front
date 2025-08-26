"use client";

import { useEffect, useState } from "react";
import { MdChevronLeft } from "react-icons/md";

const CategoryBanner = ({ productsData }) => {

  const imgSrc = process.env.NEXT_PUBLIC_IMAGE_SRC;
  const [bannerImage, setBannerImage] = useState(null);
  useEffect(() => {
    if (productsData?.banners) {
      if (
        productsData?.banners?.subCategory == null &&
        productsData?.banners?.category
      ) {
        setBannerImage(productsData?.banners?.category);
      } else if (productsData?.banners?.subCategory != null) {
        setBannerImage(productsData?.banners?.subCategory);
      }
    }
  }, [productsData]);

  return (
    <>
      {bannerImage && (
        <div
          className="w-full min-h-[210px] max-h-[240px]  flex flex-col justify-center items-center gap-[25px]"
          style={{
            backgroundImage: `url(${imgSrc}/Attachment/Category/${bannerImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <p className="text-xl lg:text-4xl font-[600]">
            {productsData?.keys?.Subcategory
              ? productsData?.keys?.Subcategory
              : productsData?.keys?.category}
          </p>
          <p className="flex items-center gap-2 mt-2">
            <span className="text-[#A0A0A0]">
              {productsData?.keys?.Subcategory
                ? productsData?.keys?.Subcategory
                : productsData?.keys?.category}
            </span>
            <MdChevronLeft />
            <span>الرئيسية</span>{" "}
          </p>
        </div>
      )}
    </>
  );
};

export default CategoryBanner;
