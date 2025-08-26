"use client";

import "./CartItems.css";
import CartSingleItem from "./CartItemsAtom/CartSingleItem/CartSingleItem";
import CartCollectionItem from "./CartItemsAtom/CartCollectionItem/CartCollectionItem";
import { useEffect, useState } from "react";
import { RiDeleteBinLine } from "react-icons/ri";
import { useMainContext } from "@/Context/MainContext";
import { getIsLogin } from "@/actions/Authentication";

const CartItems = ({
  cartItems,
  cartReload,
  onShowItemPopup,
  setShowTabbyCard,
  step,
}) => {
  const [cartSingleItems, setCartSingleItems] = useState([]);
  const [cartCollctionItems, setCartCollctionItems] = useState([]);
  useEffect(() => {
    if (cartItems?.cartItems) {
      setCartSingleItems(
        cartItems?.cartItems?.filter((item) => !item.CollectionID)
      );
      setCartCollctionItems(
        cartItems?.cartItems?.filter((item) => item.CollectionID)
      );
    }
  }, [cartItems?.cartItems]);
  const { setCartData } = useMainContext();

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
    <div className="cart-item relative">
      <div className="top flex flex-col sm:flex-row-reverse justify-between items-center">
        <h4>سلـــة المشتريـــات</h4>
        {cartItems?.freeShopping && (
          <p className="text-green-600 text-[10px] mt-1 sm:text-sm sm:mt-0">
            {cartItems?.freeShopping}
          </p>
        )}
        {cartItems?.firstOrder?.Type == "percentage" ? (
          <div className="disc">
            <span>لديك خصم</span>
            <span>
              {cartItems?.firstOrder?.Discount}
              <i className="icon-rial text-sm" />
            </span>
            <span>لأول طلب</span>
          </div>
        ) : cartItems?.firstOrder?.Type == "Value" ? (
          <div className="disc">
            <span>لديك خصم</span>
            <span>
              {cartItems?.firstOrder?.Discount}
              <i className="icon-rial text-sm" />
            </span>
            <span>لأول طلب</span>
          </div>
        ) : null}

        <div className="brdr"></div>
      </div>
      <CartSingleItem
        cartSingleItems={cartSingleItems}
        onShowItemPopup={onShowItemPopup}
        setShowTabbyCard={setShowTabbyCard}
      />
      <CartCollectionItem
        cartCollctionItems={cartCollctionItems}
        onShowItemPopup={onShowItemPopup}
        setShowTabbyCard={setShowTabbyCard}
      />
      <RiDeleteBinLine
        className="text-red-500 text-5xl cursor-pointer my-3"
        onClick={() => {
          setCartData([]);
          deleteAllItems();
        }}
      />
      <div className="cart-footer">
        <div className="tax">
          <h5>هذه الأسعار تشمل الضريبة</h5>
        </div>
        <div className="total">
          {cartItems?.firstOrder?.Type == "percentage" ? (
            <div className="disc">
              <span>لديك خصم</span>
              <span> {cartItems?.firstOrder?.Discount} </span>
              <span>لأول طلب</span>
            </div>
          ) : cartItems?.firstOrder?.Type == "Value" ? (
            <div className="disc">
              <span>لديك خصم</span>
              <span>
                {cartItems?.firstOrder?.Discount}
                <i className="icon-rial text-sm" />
              </span>
              <span>لأول طلب</span>
            </div>
          ) : null}
          <div className="products-number">
            <h5>إجمالــي المنتجــات:</h5>
            <p>
              (<span>{cartItems.cartItems.length}</span>
              <span>منتج</span>)
            </p>
          </div>
          <div className="products-price">
            <h5>سعــر المنتجــات:</h5>
            <span>
              ({cartItems?.cart?.priceBeforeDiscount}{" "}
              <i className="icon-rial text-sm" />)
            </span>
          </div>

          {cartItems.cart.priceAfterDiscount > 0 && (
            <>
              <div className="price-before">
                <h5>سعر المنتجات قبل الخصم:</h5>
                <span>
                  ({cartItems.cart.priceBeforeDiscount}{" "}
                  <i className="icon-rial text-sm" />)
                </span>
              </div>

              <div className="discount">
                <h5>كوبون الخصم</h5>
                {cartItems.cart.Discount.includes("%") ? (
                  <span>({cartItems.cart.Discount})</span>
                ) : (
                  <span>
                    ({cartItems.cart.Discount}
                    <i className="icon-rial text-sm" />)
                  </span>
                )}
              </div>
            </>
          )}
          <div className="shipping-fees">
            <h5>مصاريــف الشحــن:</h5>
            {cartItems?.freeShopping ? (
              <span className="relative before:content-[ ] before:absolute before:top-1/2 before:w-full before:h-[2px] before:bg-black_opacity">
                ( 20 <i className="icon-rial text-sm" /> )
              </span>
            ) : (
              <span>
                ( 20 <i className="icon-rial text-sm" /> )
              </span>
            )}
          </div>
          <div className="total-price">
            <h5>إجمالــي سعر المنتجــات:</h5>
            {cartItems?.cart?.priceAfterDiscount > 0 ? (
              <span>
                (
                {(
                  Number(cartItems.cart.priceAfterDiscount) +
                  +(cartItems?.freeShopping ? 0 : 20)
                ).toFixed(2)}{" "}
                <i className="icon-rial text-sm" />)
              </span>
            ) : (
              <span>
                (
                {(
                  Number(cartItems.cart.priceBeforeDiscount) +
                  +(cartItems?.freeShopping ? 0 : 20)
                ).toFixed(2)}{" "}
                <i className="icon-rial text-sm" />)
              </span>
            )}
          </div>
        </div>
      </div>
      <div
        className={`layer ${
          step == 4 ? "block" : "hidden"
        } absolute top-0 bottom-0 left-0 right-0 bg-black_opacity opacity-10`}
      ></div>
    </div>
  );
};

export default CartItems;
