"use client";
import { BsTrash } from "react-icons/bs";
import { useMainContext } from "@/Context/MainContext";
import Image from "next/image";
const CartSingleItem = ({
  cartSingleItems,
  onShowItemPopup,
  setShowTabbyCard,
}) => {
  let imageSrc = process.env.NEXT_PUBLIC_IMAGE_SRC;
  const { addToCartFunc, cartReload } = useMainContext();
  return (
    <>
      {cartSingleItems?.map((cart, index) => {
        return (
          <div className="cart-details" key={index}>
            <div className="price-qty-container flex items-center">
              <div className="price-qty-content">
                <div className="price-container flex items-center gap-5">
                  <BsTrash
                    className="text-red-500 text-xl cursor-pointer"
                    onClick={() => {
                      onShowItemPopup(cart, event), setShowTabbyCard(false);
                    }}
                  />
                  {cart?.product?.OriginalPrice ? (
                    <>
                      <i className="icon-rial text-sm" />
                      <div className="price">
                        {cart?.product?.OriginalPrice}
                      </div>
                    </>
                  ) : (
                    <>
                      <i className="icon-rial text-sm" />
                      <div className="price">{cart?.product?.Price}</div>
                    </>
                  )}
                </div>
                <div className="quentity-container mx-3">
                  <button
                    onClick={() => {
                      addToCartFunc(
                        "minus",
                        cart?.barcode,
                        cart?.price,
                        cart?.Quantity
                      );
                      setShowTabbyCard(false);
                    }}
                    disabled={cart.Quantity == 1 || cartReload ? true : false}
                    style={{
                      opacity: cart.Quantity == 1 || cartReload ? ".2" : "1",
                    }}
                  >
                    -
                  </button>
                  <div className="quentity">{cart.Quantity}</div>
                  <button
                    onClick={() => {
                      addToCartFunc(
                        "plus",
                        cart?.barcode,
                        cart.price,
                        cart?.Quantity
                      );
                      setShowTabbyCard(false);
                    }}
                    disabled={
                      cart.Quantity == cart.productQuantityInventory ||
                      cartReload
                        ? true
                        : false
                    }
                    style={{
                      opacity:
                        cart.Quantity == cart.productQuantityInventory ||
                        cartReload
                          ? ".2"
                          : "1",
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
              {/* <div
              className="qty-notify"
              style={{
                opacity:
                  cart.Quantity == cart.productQuantityInventory ? "1" : "0",
              }}
            > */}
              {/* <NotifyComp
                notify={{ msg: "لقد وصلت للحد الأقصي", state: "error" }}
              /> */}
              {/* </div> */}
            </div>
            <div className="caption-img-container">
              <div className="caption">
                <h5 className="title">{cart?.product?.Name}</h5>
                {cart?.variant?.color?.Value && (
                  <div className="color-container text-[14px]">
                    <h6 className="color-label">:اللـون</h6>
                    <span
                      className="color"
                      style={{
                        color: cart?.variant?.color?.Value,
                      }}
                    >
                      {cart?.variant?.color?.Value}
                    </span>
                  </div>
                )}
                {cart?.variant?.thickness && (
                  <div className="thickness-container text-[14px]">
                    <h6 className="thickness-label">:السٌمـك</h6>
                    <span className="thickness">
                      {cart?.variant?.thickness?.Value}
                    </span>
                  </div>
                )}
                {cart?.variant?.Size && (
                  <div className="size-container text-[14px]">
                    <h6 className="size-label">:المقـاس</h6>
                    <span className="size">{cart?.variant?.Size}</span>
                  </div>
                )}
                {cart?.product?.trademark != null && (
                  <div className="trademark-container text-xs font-bold">
                    <span className="trademark">
                      {cart?.product?.trademark?.TrademarkName}
                    </span>
                  </div>
                )}
              </div>
              <div className="img-container">
                <Image
                  src={`${imageSrc}/products/${cart?.product?.color_image?.Image}`}
                  alt={cart?.product?.Name}
                  width={100}
                  height={100}
                />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};
export default CartSingleItem;
