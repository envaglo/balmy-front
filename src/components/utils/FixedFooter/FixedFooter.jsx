"use client";
import { AiOutlineAppstore } from "react-icons/ai";
import { HiMiniBars3 } from "react-icons/hi2";
import { IoSearchOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { RiShoppingBagLine } from "react-icons/ri";
import Link from "next/link";
import { useMainContext } from "@/Context/MainContext";
import { ImWhatsapp } from "react-icons/im";

export default function FixedFooter() {
  const { setShowSearcheLayer, setOpenAside } = useMainContext();
  let data = [
    {
       icon : <ImWhatsapp className="sm:text-xl" />,
       text : 'واتساب',
       path : 'https://wa.me/+966920016180'

    },

    {
      icon: <HiMiniBars3 className="sm:text-xl" />,
      text: "التصنيفات",
      onClick: () => setOpenAside(true),
    },
    {
      icon: <IoSearchOutline className="sm:text-xl" />,
      text: "بحث",
      onClick: () => setShowSearcheLayer(true),
    },
    {
      icon: <FaRegHeart className="sm:text-xl" />,
      text: "المفضلة",
      path: "/wishes",
    },
    {
      icon: <RiShoppingBagLine className="sm:text-xl" />,
      text: "السلة",
      path: "/cart",
    },
  ];
  return (
    <div className="fixed-footer fixed bottom-0 w-full flex justify-between p-4 bg-white lg:hidden z-10">
      {data.map((link, index) =>
        link.onClick ? (
          <button
            key={index}
            onClick={link.onClick}
            className="flex flex-col justify-center items-center gap-1 text-black"
          >
            <span>{link.icon}</span>{" "}
            <span className="text text-xs sm:text-base text-black">
              {link.text}
            </span>
          </button>
        ) : (
          <Link
            href={link.path}
            key={index}
            className="flex flex-col justify-center items-center gap-1 text-black"
          >
            <span>{link.icon}</span>{" "}
            <span className="text text-xs sm:text-base text-black">
              {link.text}
            </span>
          </Link>
        )
      )}
    </div>
  );
}
