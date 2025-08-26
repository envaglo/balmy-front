"use client";

import Image from "next/image";
import Link from "next/link";
import { IoSearch } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { HiBars3CenterLeft, HiOutlineShoppingCart } from "react-icons/hi2";
import logo from "../../../../assets/images/logo.jpg";
import { useState } from "react";
import AddToCart from "@/components/addToCart/AddToCart";
import { useMainContext } from "@/Context/MainContext";

const HeaderComponent = ({ categories, token }) => {
  const { wishData,cartData, setShowSearcheLayer,setOpenAside } =useMainContext();

  let [openCart, setOpenCart] = useState(false);

  const icons = [
    {
      icon: <IoSearch className="text-2xl cursor-pointer hidden md:block" />,
      onClick: () => setShowSearcheLayer(true),
    },
    {
      icon: <FaRegUser className="text-2xl cursor-pointer hidden md:block" />,
      path: token?"/dashboard/user-info":"/login",
    },
    {
      icon: <FaRegHeart className="text-2xl font-extrabold cursor-pointer" />,
      path: "/wishes",
    },
    {
      icon: (
        <HiOutlineShoppingCart
          className="text-2xl cursor-pointer"
          onClick={() => {
            setOpenCart(true);
          }}
        />
      ),
      path: "#",
    },
  ];

  return (
    <>
      <div className="header sticky top-0 w-full bg-white flex justify-between items-center z-40 shadow-md px-3 py-2 lg:px-[2.6rem]">
        {/* navbar-toggler */}
        <div className="w-[80px] md:min-w-[140px] lg:hidden">
          <HiBars3CenterLeft
            className=" text-2xl font-[500] cursor-pointer "
            onClick={() => {
              setOpenAside(true);
            }}
          />
        </div>

        {/* logo */}
        <div className="logo flex justify-center lg:justify-start flex-1 lg:flex-initial ">
          <Link href="/">
            <Image
              width={135}
              height={50}
              src={logo}
              alt="balmy Perfume store"
              style={{
                width: "135px",
                height: "50px",
              }}
            />
          </Link>
        </div>

        {/* categories */}
        <div className="hidden lg:flex gap-10">
          {categories.categories?.map((category, idx) => (
            <Link
              key={idx}
              href={`/products/${category.slug}`}
              className="text-blackColor text-lg group/link  font-[500] relative"
            >
              <span className="group-hover/link:text-newIdentityColor transition-all duration-500 ">
                {category.arabic_name}
              </span>
            </Link>
          ))}
        </div>

        {/* icons */}
        <div className="flex justify-end gap-2 lg:gap-5 w-[80px] md:min-w-[140px]">
          {icons.map((icon, index) =>
            icon.onClick ? (
              <button
                key={index}
                onClick={icon.onClick}
                className="text-blackColor hover:text-newIdentityColor transition-all duration-500 font-[500] relative"
              >
                {icon.icon}
              </button>
            ) : icon.path ? (
              <Link
                key={index}
                href={icon.path}
                className="text-blackColor hover:text-newIdentityColor transition-all duration-500 font-[500] relative"
              >
                {icon.icon}
                {index == 2 && (
                  <span className="bg-newIdentityColor text-white  w-[15px] h-[15px] rounded-full text-xs flex justify-center items-center absolute -top-2 -right-2">
                     {wishData?.length||0}
                  </span>
                )}
                {index == 3 && (
                  <span className="bg-newIdentityColor text-white  w-[15px] h-[15px] rounded-full text-xs flex justify-center items-center absolute -top-2 -right-2">
                    {cartData?.cartItems?.length||0}
                  </span>
                )}
              </Link>
            ) : (
              <span key={index}>{icon.icon}</span>
            )
          )}
        </div>
         
         <AddToCart openCart={openCart} setOpenCart={setOpenCart} />

      </div>
    </>
  );
};
export default HeaderComponent;
