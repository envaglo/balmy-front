"use client";
import { v4 as uuidv4 } from "uuid";
// import { getCookie, setCookie } from "cookies-next";
import {
  addToCart,
  getCartDataSrver,
  removeCartItem,
} from "@/actions/CartActions";
import {
  getWishlistDataSrver,
  addToWishlist,
  removeFromWishlist,
} from "@/actions/wishList";
import SnapTrackEvents from "@/CustomHooks/SnapTrackEvents/SnapTrackEvents";
import { createContext, useState, useContext, useEffect } from "react";
import { getCookie, setCookie } from "cookies-next";
const MainContext = createContext();
export const MainContextProvider = ({ children }) => {
  let [openAside, setOpenAside] = useState(false);
  // Create session and set it in cookie
  const [sessionId, setSessionId] = useState(null);
  useEffect(() => {
    if (!getCookie("session_id")) {
      const newSessionId = uuidv4();
      setCookie("session_id", newSessionId, { maxAge: 60 * 60 * 2 });
      setSessionId(newSessionId);
    } else {
      setSessionId(getCookie("session_id"));
    }
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const userInfo = localStorage.getItem("userInfo");
      const userData = JSON.parse(userInfo);
      SnapTrackEvents(
        "PAGE_VIEW",
        null,
        null,
        null,
        null,
        null,
        userData?.email,
        null,
        null,
        null,
        null,
        userData?.name,
        null,
        null
      );
    }
  }, []);
  const [showProductDetailsMenu, setShowDetailsMenu] = useState(false);
  const [productBarcode, setProductBarcode] = useState(null);
  const [showSearcheLayer, setShowSearcheLayer] = useState(false);
  const showAndGetProductBarcode = (barcode) => {
    setProductBarcode(barcode);
    setShowDetailsMenu(true);
  };
  // get wishlist data
  const [wishlistReload, setWishlistReaload] = useState(false);
  const [wishData, setWishData] = useState([]);
  const getWishlistData = async () => {
    let data = await getWishlistDataSrver(sessionId);
    setWishData(data);
  };
  useEffect(() => {
    getWishlistData();
  }, [wishlistReload, sessionId]);

  // add and remove item from wishList
  const toggleWishList = async (type, productSlug) => {
    setWishlistReaload(true);
    if (type == "add") {
      await addToWishlist(sessionId, productSlug);
    } else {
      await removeFromWishlist(sessionId, productSlug);
    }
    setWishlistReaload(false);
  };

  // get cart data
  const [cartReload, setCartReload] = useState(false);
  const [cartData, setCartData] = useState([]);
  const getCartData = async () => {
    let data = await getCartDataSrver(sessionId);
    setCartData(data);
  };
  useEffect(() => {
    getCartData();
  }, [cartReload, sessionId]);
  const addToCartFunc = async (type, barcode, price, quantity) => {
    try {
      setCartReload(true);
      if (type === "plus") {
        await addToCart(sessionId, barcode, quantity + 1);
      } else if (type === "add") {
        await addToCart(sessionId, barcode, 1);
      } else {
        await addToCart(sessionId, barcode, quantity - 1);
      }
    } catch (error) {
      console.error("Failed to update cart:", error);
    } finally {
      setCartReload(false);
    }
  };
  const removeFromCart = async (cartItemId) => {
    setCartReload(true);
    await removeCartItem(sessionId, cartItemId);
    setCartReload(false);
  };
  return (
    <MainContext.Provider
      value={{
        showProductDetailsMenu,
        setShowDetailsMenu,
        productBarcode,
        showAndGetProductBarcode,
        showSearcheLayer,
        setShowSearcheLayer,
        wishData,
        toggleWishList,
        wishlistReload,
        cartData,
        setCartData,
        addToCartFunc,
        removeFromCart,
        cartReload,
        setCartReload,
        openAside,
        setOpenAside,
      }}
    >
      {children}
    </MainContext.Provider>
  );
};
export function useMainContext() {
  return useContext(MainContext);
}
