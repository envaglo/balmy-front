"use server";
import { revalidateTag } from "next/cache";
import { getIsLogin } from "./Authentication";
import { redirect } from "next/navigation";
let API_URL = process.env.NEXT_PUBLIC_API_URL;
// get cart data
export const getCartDataSrver = async (sessionId) => {
  let token = await getIsLogin();
  try {
    let response = await fetch(`${API_URL}/getMyCart`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        session: sessionId,
      },
      tags: ["cart"],
      cache: "no-store",
    });
    const result = await response.json();
    if (response.ok) {
      return result?.data;
    } else {
      console.error("حدث خطأ ما");
      return null;
    }
  } catch (e) {
    console.log(e);
  }
};
// Add to cart
export const addToCart = async (sessionId, barcode, quantity) => {
  let token = await getIsLogin();
  try {
    let response = await fetch(`${API_URL}/addItem`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        session: sessionId,
      },
      body: JSON.stringify({
        barcode,
        quantity,
      }),
    });

    revalidateTag("cart");
    if (!response.ok) {
      throw new Error("حدث خطأ ما");
    }
  } catch (e) {
    console.log(e);
  }
};
// delete cart item
export const removeCartItem = async (sessionId, cartItemID) => {
  let token = await getIsLogin();
  try {
    let response = await fetch(`${API_URL}/deleteItem/${cartItemID}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        session: sessionId,
      },
    });
    revalidateTag("cart");
    if (!response.ok) {
      throw new Error("حدث خطأ ما");
    }
  } catch (e) {
    console.log(e);
  }
};
// this function to fetch pexil api to send data to snapchat pexil
export const petchPexilApi = async () => {
  let token = await getIsLogin();
  try {
    let response = await fetch(`${API_URL}/getLastOne/pixel`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.ok) {
      let result = await response.json();
      return result.data;
    }
  } catch (e) {}
};
// create and make order
// export const createOrderServer = async (
//   ShippingAddress,
//   ShippingCity,
//   DeliveryComments,
//   choosePaymentMethod,
//    username,
//    cardNumber,
//    month,
//    year,
//    cvc
// ) => {
//   let token = await getIsLogin();
//   try {
//     let payload;

//     if (choosePaymentMethod === "moyasar") {
//       payload = { username : username, cardNumber: cardNumber, month : month, year : year, cvc : cvc };
//     } else {
//       const method =
//         choosePaymentMethod === "tabby"
//           ? "tabby"
//           : choosePaymentMethod === "telr"
//           ? "telr"
//           : "apple";
//       payload = {
//         ShippingAddress,
//         ShippingCity,
//         DeliveryComments,
//         Method: method,
//       };
//     }

//     const res = await fetch(`${API_URL}/makeOrder`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify(payload),
//     });

//     if (!res.ok) {
//       const t = await res.text().catch(() => "");
//       throw new Error(
//         `Request failed: ${res.status} ${res.statusText}${t ? ` — ${t}` : ""}`
//       );
//     }

//     return await res.json();
//   } catch (e) {
//     console.log(e);
//   }
// };

// export const createOrderServer = async (
//   ShippingAddress,
//   ShippingCity,
//   DeliveryComments,
//   choosePaymentMethod,
//   moyasarToken
// ) => {

//   const token = await getIsLogin();
//   try {
//     let payload;

//     if (choosePaymentMethod === "moyasar") {
//       payload = {
//         ShippingAddress: ShippingAddress,
//         ShippingCity: ShippingCity,
//         Method : "moyasar",
//         DeliveryComments: DeliveryComments,
//         card :moyasarToken }

//     } else {
//       const Method =
//         choosePaymentMethod === "tabby"
//           ? "tabby"
//           : choosePaymentMethod === "telr"
//           ? "telr"
//           : "apple";

//       payload = {
//         ShippingAddress: ShippingAddress,
//         ShippingCity: ShippingCity,
//         DeliveryComments: DeliveryComments,
//         Method: Method,
//       };
//     }
//     const res = await fetch(`${API_URL}/makeOrder`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify(payload),
//     });

//     const data = await res.json().catch(() => ({}));
//     if (!res.ok) {
//       return { error: data?.message || `Request failed: ${res.status}` };
//     }
//    if(res.ok) {
//      return data;
//    }
//   } catch (e) {
//     return { error: e?.message || "Unknown error" };
//   }
// };
export const createOrderServer = async (
  ShippingAddress,
  ShippingCity,
  DeliveryComments,
  choosePaymentMethod,
  moyasarCard
) => {
  const token = await getIsLogin();

  const toErrorString = (v) => {
    if (typeof v === "string") return v;
    try {
      return JSON.stringify(v);
    } catch {
      return "Unknown error";
    }
  };

  try {
    let payload;

    if (choosePaymentMethod === "moyasar") {
      if (!moyasarCard) return { error: "Missing Moyasar card data" };

      payload = {
        ShippingAddress,
        ShippingCity,
        DeliveryComments,
        Method: "moyasar",
        card: moyasarCard,
      };
    } else {
      const Method =
        choosePaymentMethod === "tabby"
          ? "tabby"
          : choosePaymentMethod === "telr"
          ? "telr"
          : "apple";

      payload = {
        ShippingAddress,
        ShippingCity,
        DeliveryComments,
        Method,
      };
    }
    console.log(payload);
    const res = await fetch(`${API_URL}/makeOrder`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    let data = {};
    try {
      data = await res.json();
    } catch {}

    if (!res.ok) {
      return { error: toErrorString(data?.message || data) };
    }

    return data;
  } catch (e) {
    return { error: e?.message || "Unknown error" };
  }
};

// use coupone
export const useCoupone = async (couponName) => {
  let token = await getIsLogin();
  try {
    let response = await fetch(`${API_URL}/getCoupon`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        coupon: couponName,
      }),
    });
    revalidateTag("cart");
    let data = await response.json();
    return data;
  } catch (e) {
    console.log(e);
  }
};
