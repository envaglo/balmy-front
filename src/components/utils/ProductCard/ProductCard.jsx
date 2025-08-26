"use client";

import { FaRegHeart } from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useMainContext } from "@/Context/MainContext";
import AvilableOrNotComp from "@/components/SingleProductDetails/SingleProductCardAtoms/SingleProductDetails/SingleProductDetailsAtoms/AvilableOrNotComp";

const ProductCard = ({ index, product, type, style }) => {
  const {
    wishData,
    toggleWishList,
    wishlistReload,
    addToCartFunc,
    showAndGetProductBarcode,
    setShowSearcheLayer,
  } = useMainContext();

  let [quantity, setQuantity] = useState(0);
  const [hoverIndex, setHoverIndex] = useState(null);
  const imageSrc = process.env.NEXT_PUBLIC_IMAGE_SRC;
  const [isInWishList, setIsInWishList] = useState(
    wishData &&
      wishData?.some((wishProduct) => wishProduct?.slug == product?.slug)
  );
  const maxQty = Number.isFinite(product?.allQuantity)
    ? Number(product.allQuantity)
    : Infinity;
  useEffect(() => {
    setIsInWishList(
      wishData &&
        wishData?.some((wishProduct) => wishProduct?.slug == product?.slug)
    );
  }, [product?.slug, wishData]);

  return (
    <div
      className={`product-card ${style}  `}
      onMouseOver={() => setHoverIndex(index)}
      onMouseLeave={() => setHoverIndex(null)}
    >
      <div className="product-container relative overflow-hidden">
        {product?.Discount > 0 && (
          <span className="inline-block bg-newIdentityColor text-white text-xs rounded-lg py-0.5 px-2 absolute left-3 top-3 z-10">
            - {product?.Discount}%
          </span>
        )}

        <Link href={`/product-details/${product?.Barcode}`}>
          <Image
            width={400}
            height={400}
            src={`${imageSrc}/products/${product?.Colors[0]?.Image[0]}`}
            alt={product.Name}
            className="rounded-md"
          />
        </Link>

        <div className="block lg:hidden flex items-center justify-center gap-5 absolute bottom-3 left-0 right-0">
          <button
            className="w-[75%] bg-white py-2 mb-1 rounded-xl mx-auto cursor-pointer text-xs md:text-base"
            onClick={() =>
              addToCartFunc("plus", product?.Barcode, product?.Price)
            }
          >
            أضف للسله
          </button>
        </div>
        <div className="layer absolute top-0 left-0 cursor-pointer hidden lg:block">
          <Link href={`/product-details/${product?.Barcode}`}>
            <Image
              width={400}
              height={400}
              src={`${imageSrc}/products/${product?.Colors[0]?.Image[1]}`}
              alt={product.Name}
              className={`transition duration-700 rounded-md ${
                hoverIndex === index ? "opacity-100" : "opacity-0"
              }`}
            />
          </Link>

          <div
            className={`icons absolute transition duration-700 ${
              hoverIndex === index ? "right-3" : "-right-[100%]"
            } top-3 flex flex-col gap-2`}
          >
            <FaRegHeart
              disabled={wishlistReload}
              onClick={() =>
                toggleWishList(isInWishList ? "remove" : "add", product?.slug)
              }
              className={`${
                isInWishList ? "text-newIdentityColor" : "text-black"
              } ${
                wishlistReload ? "opacity-30" : "opacity-100"
              }text-lg md:text-2xl cursor-pointer hidden lg:block`}
            />
            <Link
              href={`/product-details/${product?.Barcode}`}
              className="text-black"
            >
              <FiEye className="text-lg md:text-2xl cursor-pointer" />
            </Link>
          </div>
          <div
            className={`bottom p-2 absolute transition duration-700 overflow-hidden ${
              hoverIndex === index ? "bottom-0" : "-bottom-[100%]"
            } left-0 w-full flex flex-col gap-3 cursor-pointer`}
          >
            <button
              className="w-[95%] bg-white py-2 mb-1 rounded-xl mx-auto cursor-pointer text-xs md:text-base"
              onClick={() => addToCartFunc("add", product?.Barcode, 1)}
            >
              أضف للسله
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 my-2 p-2">
        <Link
          className="text-right font-[500] text-[var(--black-color)]"
          href={`/product-details/${product.Barcode}`}
        >
          {product.Name.length > 30
            ? "..." + product.Name.slice(0, 30)
            : product.Name}
        </Link>
        <div className="price flex justify-between items-center gap-2 ">
          <p className="font-[500] text-[13px] flex justify-end items-center gap-1">
            <i className="icon-rial text-lg" />
            <span className="text-right text-lg">{product?.Price}</span>
          </p>
          <AvilableOrNotComp productQuantity={product?.allQuantity} />
        </div>
      </div>
    </div>
  );
};
export default ProductCard;
