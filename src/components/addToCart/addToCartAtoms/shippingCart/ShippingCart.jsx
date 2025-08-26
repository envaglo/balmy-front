"use client";

import { getIsLogin } from "@/actions/Authentication";
import EmptyData from "@/components/utils/EmptyData/EmptyData";
import { useMainContext } from "@/Context/MainContext";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IoMdClose } from "react-icons/io";
import { RiDeleteBinLine } from "react-icons/ri";

export default function ShippingCart({ openCart, setOpenCart }) {
  const router = useRouter();
  let imageSrc = process.env.NEXT_PUBLIC_IMAGE_SRC;
  const { cartData, removeFromCart, setCartData } = useMainContext();
  const navigateTo = (path) => {
    router.push(path);
    setOpenCart(false);
  };
  let API_URL = process.env.NEXT_PUBLIC_API_URL;

  async function deleteAllItems() {
    let token = await getIsLogin();
    const res = await fetch(`${API_URL}/cart-remove-all`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      console.log("deleted all products");
    }
  }
  return (
    <div className="shpping-cart flex justify-between flex-col gap-3 relative py-5 lg:min-w-[300px]">
      <div className="flex justify-between items-center">
        <IoMdClose
          className="close cursor-pointer text-lg hover:text-newIdentityColor"
          onClick={() => {
            setOpenCart(false);
          }}
        />
      </div>
      {cartData?.freeShopping && (
        <div className="bg-[#f5f6ec] rounded-lg p-2 text-center">
          مبروك لقد حصلت علي شحن مجاني
        </div>
      )}

      {cartData?.cartItems?.length > 0 ? (
        <div className="h-[70vh] overflow-y-auto flex flex-col gap-2">
          {cartData?.cartItems.map((cartItem, idx) => (
            <div key={idx} className="flex gap-2  ">
              <Image
                src={`${imageSrc}/products/${cartItem?.product?.color_image?.Image}`}
                alt={cartItem?.product?.Name}
                width={100}
                height={200}
                className="rounded-md"
              />
              <div className="flex flex-col gap-2 justify-center w-full">
                <div className="flex justify-between gap-5">
                  <div
                    onClick={() =>
                      navigateTo(
                        `/product-details/${cartItem?.product?.Barcode}`
                      )
                    }
                    className="text-xs text-blackColor sm:text-sm md:text-base text-ellipsis whitespace-nowrap overflow-hidden "
                  >
                    {cartItem?.product?.Name}
                  </div>
                  <button
                    onClick={() => removeFromCart(cartItem?.CartItemID)}
                    className="text-[#f03e3e] underline text-xs sm:text-sm md:text-base"
                  >
                    حذف
                  </button>
                </div>
                <div className="flex justify-between gap-5">
                  <p className="text-xs sm:text-sm md:text-base">
                    <span>{cartItem?.product.Price}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="h-full w-full flex justify-center items-center">
          <EmptyData text="لا توجد منتجات في السله" />
        </div>
      )}
      {cartData?.cartItems?.length > 0 && (
        <RiDeleteBinLine
          className="text-red-500 text-3xl cursor-pointer my-3"
          onClick={() => {
            setCartData([]);
            deleteAllItems();
          }}
        />
      )}

      {cartData?.cartItems?.length > 0 && (
        <div className=" w-full flex flex-col gap-1 px-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <i className="icon-rial text-sm" />
              <h1 className="text-xl">
                {(cartData?.cart?.priceBeforeDiscount + 20)?.toFixed(2)}
              </h1>
            </div>
            <h1 className="text-xl">الإجمالي</h1>
          </div>
          <div
            onClick={() => navigateTo("/cart")}
            className="w-fit cursor-pointer text-blackColor px-3 m-auto border-solid border-[1px] border-black rounded-md hover:bg-black transition-all duration-500 hover:text-white"
          >
            أكمل الشراء
          </div>
        </div>
      )}
    </div>
  );
}
