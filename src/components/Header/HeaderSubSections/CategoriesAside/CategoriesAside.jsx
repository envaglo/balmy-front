"use client"

import { IoClose } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import { FaRegUser, FaWhatsapp } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getCategoriesData } from "@/actions/CategoriesAndSubCategoriesActions";
import { getIsLogin } from "@/actions/Authentication";
import { useMainContext } from "@/Context/MainContext";

export default function CategoriesAside() {

  const { openAside, setOpenAside } = useMainContext();
  const [categories, setCategories] = useState({});
  const [token, setToken] = useState("");
  const router = useRouter();
  const CategoriesAsideRef = useRef();
  const handleOutsideClick = (e) => {
    if (e.target == CategoriesAsideRef.current) {
      setOpenAside(false);
    }
  };
  useEffect(() => {
    const getCategoriesDataFunc = async () => {
      setCategories(await getCategoriesData());
      setToken(await getIsLogin());
    };
    getCategoriesDataFunc();
  }, []);
  const navigateTo = (path) => {
    router.push(path);
    setOpenAside(false);
  };
  return (
    <div
      ref={CategoriesAsideRef}
      onClick={handleOutsideClick}
      className={`z-[999] header-aside bg-[var(--layer-bg-color)] fixed w-full h-screen top-0 ${
        openAside ? "left-0" : "-left-full"
      }`}
    >
      <div
        className={` aside-container bg-[var(--white-color)] max-w-[350px] h-full px-4 py-5 transition-transform duration-500 ${
          openAside ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <IoClose
          className="close text-xl lg:text-2xl cursor-pointer transition duration-500 hover:rotate-90 hover:text-newIdentityColor"
          onClick={() => {
            setOpenAside(false);
          }}
        />

        <div className=" flex flex-col gap-2 my-3">
          {categories.categories?.map((category, idx) => (
            <div
              key={idx}
              onClick={() => navigateTo(`/products/${category.slug}`)}
              className="text-blackColor text-lg group/link  font-[500] relative cursor-pointer"
            >
              <span className="group-hover/link:text-newIdentityColor transition-all duration-500 ">
                {category.arabic_name}
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex  gap-4">
            <div
              onClick={() => navigateTo("/wishes")}
              className="flex items-center p-2 gap-3 text-blackColor bg-[var(--gray-color)] rounded-lg cursor-pointer transition duration-500 hover:bg-[var(--black-color)] hover:text-[var(--white-color)]"
            >
              <FaRegHeart />
            </div>
            <div
              onClick={() =>
                navigateTo(token ? "/dashboard/user-info" : "/login")
              }
              className="flex items-center p-2 gap-3 text-blackColor bg-[var(--gray-color)] rounded-lg cursor-pointer transition duration-500 hover:bg-[var(--black-color)] hover:text-[var(--white-color)]"
            >
              <FaRegUser />
            </div>
            <span className="flex items-center p-2 gap-3 bg-[var(--gray-color)] rounded-lg cursor-pointer transition duration-500 hover:bg-[var(--black-color)] hover:text-[var(--white-color)]">
              <IoSearch />
            </span>
          </div>

          <div
            onClick={() => navigateTo(`/services/contact-us`)}
            className="text-blackColor text-lg font-[500] cursor-pointer"
          >
            Need Help?
          </div>
          <p className="flex items-center gap-3 ">
            <MdOutlineMail />
            <Link className="text-blackColor" href="mailto:info@perfumetc.com">
              info@perfumetc.com
            </Link>
          </p>
          <p className="flex items-center gap-3 ">
            <FaWhatsapp />
            <Link
              className="text-blackColor"
              href="https://wa.me/966920016180"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp 920016180"
            >
              ⁦+966920016180⁩
            </Link>
          </p>
          <p className="flex items-center gap-3 ">
            <FaPhoneAlt />
            <Link className="text-blackColor" href="tel:8003030030">
              8003030030
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
