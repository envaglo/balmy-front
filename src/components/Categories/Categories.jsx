"use client";

import Image from "next/image";
import { GoArrowUpRight } from "react-icons/go";
import { useState, useEffect } from "react";
import "./Categories.css";
import women from "@/assets/images/categories/women.jpg";
import nesh from "@/assets/images/categories/nesh.jpg";
import smallNesh from "@/assets/images/categories/neshll.jpg";
import kids from "@/assets/images/categories/kids.jpg";
import smallKids from "@/assets/images/categories/kidsll.jpg";
import men from "@/assets/images/categories/men.jpg";
import Link from "next/link";
export default function Categories() {
  const [isExtraLarge, setIsExtraLarge] = useState(false);
  useEffect(() => {
    const checkScreenSize = () => {
      setIsExtraLarge(window.innerWidth >= 1024);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  let data = [
    {
      class: "item1",
      image: women,
      category: "حريمي",
      path: "/products/women's",
    },
    {
      class: "item2",
      image: nesh,
      category: "النيش",
      path: "/products/niche",
    },
    {
      class: "item3",
      image: kids,
      category: "أطفالي",
      path: "/products/kid's",
    },
    {
      class: "item4",
      image: men,
      category: "رجالي",
      path: "/products/men's",
    },
  ];

  return (
    
      <div className="categories-container  gap-3 p-5 lg:p-10 lg:max-w-[80%] m-auto overflow-hidden">
        {data.map((category, arrayIndex) => (
          <Link key={arrayIndex} className="single-category relative overflow-hidden cursor-pointer flex justify-center items-center" href={category?.path} style={{ gridArea: `${category.class}` }}>
        
            <Image
              width={400}
              height={400}
              src={
                category.class === "item2" && isExtraLarge
                  ? smallNesh
                  : category.class === "item3" && isExtraLarge
                  ? smallKids
                  : category.image
              }
              alt={category.category}
              className={`rounded-xl transform hover:scale-[1.04] transition-all duration-500 ${
                category.class == "item2" || category.class == "item3"
                  ? "h-full lg:h-auto"
                  : ""
              } `}
            />
            <Link
              href={category?.path}
              className="mx-auto text-black absolute bg-white rounded-2xl py-2 text-center bottom-5 left-[50%] transform -translate-x-1/2 cursor-pointer flex items-center justify-center gap-1 transition-all duration-500 w-[100px] lg:w-[150px]"
            > 
              <span className="text-xs md:text-base">{category.category}</span>
              <GoArrowUpRight className="transform scale-0 w-0" />
            </Link>
          </Link>
        ))}
      </div>
  );
}
