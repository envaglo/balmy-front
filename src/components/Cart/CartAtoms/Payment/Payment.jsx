"use client";

import "./Payment.css";
import { useState, useMemo } from "react";
import Image from "next/image";

import TabbyCheckout from "../../../Tabby/TabbyCheckout/TabbyCheckout";
import madaLogo from "../../../../../public/images/payment-method/madaLogo.svg";
import masterCardLogo from "../../../../../public/images/payment-method/masterCardLogo.svg";
import visaLogo from "../../../../../public/images/payment-method/visaLogo.svg";
import applePayLogo from "../../../../../public/images/payment-method/applePayLogo.svg";
import tabbyLogo from "../../../../../public/images/payment-method/tabby-badge.svg";
import moyasarLogo from "../../../../../public/images/payment-method/moyaser.jpg";

const Payment = ({
  choosePaymentMethod,
  setChoosePaymentMethod,
  showTabbyCard,
  setShowTabbyCard,
  regectedOrder,
  cartItems,
  createOrder, // accepts optional { moyasarToken?: string }
  setStep,
  setNotify,
  createOrderReaload,
  shippingAddress,
  shippingCity,
  deliveryComment,
  userData,
}) => {
  // ---- Amounts (same logic you had) ----
  const cart = cartItems?.cart || {};
  const priceBeforeDiscount = Number(cart.priceBeforeDiscount || 0);
  const priceAfterDiscount = Number(cart.priceAfterDiscount || 0);
  const shippingFee = cartItems?.freeShopping ? 0 : 25;

  const tabbyPrice = useMemo(() => {
    const base =
      priceAfterDiscount > 0 ? priceAfterDiscount : priceBeforeDiscount;
    const total = Number(base) + Number(shippingFee);
    return Number.isFinite(total) ? total : 0;
  }, [priceAfterDiscount, priceBeforeDiscount, shippingFee]);

  const isTabbyRejected = !!regectedOrder;

  // ---- Local UI state for Moyasar form (UI only; we tokenize on Pay) ----
  const [moyasarForm, setMoyasarForm] = useState(false);
  const [userName, setUserName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState(""); // "MM/YY"
  const [cvc, setCvc] = useState("");

  // ---- Format helpers ----
  const formatCardNumber = (value) =>
    value
      .replace(/\D/g, "")
      .slice(0, 19)
      .replace(/(.{4})/g, "$1 ")
      .trim();

  const handleCardNumberChange = (e) =>
    setCardNumber(formatCardNumber(e.target.value));

  const handleExpiryChange = (e) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 4); // MMYY
    if (v.length >= 3) v = `${v.slice(0, 2)}/${v.slice(2)}`;
    setExpiry(v);
  };

  const handleCvcChange = (e) =>
    setCvc(e.target.value.replace(/\D/g, "").slice(0, 4));

  const selectMethod = (method) => {
    setChoosePaymentMethod(method);
    setShowTabbyCard(method === "tabby");
    setMoyasarForm(method === "moyasar");
  };

  // ---- Tokenize with Moyasar (client-side) ----
  const tokenizeWithMoyasar = () => {
    let [mm = "", yy = ""] = (expiry || "").split("/").map((s) => s.trim());
    if (!userName || !cardNumber || !mm || !yy || !cvc) {
      setNotify?.({ msg: "أكمل بيانات البطاقة", success: false });
      return null;
    }
    if (mm.length === 1) mm = `0${mm}`;
    const fullYear = yy.length === 2 ? `20${yy}` : yy;
    return {
      name: userName,
      number: cardNumber.replace(/\s/g, ""),
      month: mm,
      year: fullYear,
      cvc,
    };
  };

  // const handlePayClick = async () => {
  //   if (createOrderReaload) return;
  //   if (choosePaymentMethod === "moyasar") {
  //     const token = tokenizeWithMoyasar();
  //     console.log(token);
  //     if (!token) return;
  //     await createOrder?.(token);
  //     return;
  //   }
  //   // other methods (tabby / telr / apple)
  //   await createOrder?.();
  // };
  const handlePayClick = async () => {
    if (createOrderReaload) return;

    // Validate required data before proceeding
    if (!choosePaymentMethod) {
      setNotify?.({ msg: "من فضلك إختر طريقة الدفع", success: false });
      return;
    }

    // Get shipping info from userData if not provided directly
    const finalShippingAddress = shippingAddress || userData?.Address || "";
    const finalShippingCity = shippingCity || userData?.CityID || "";
    
    if (!finalShippingAddress || !finalShippingCity) {
      setNotify?.({ msg: "معلومات الشحن غير مكتملة. يرجى العودة لصفحة الشحن", success: false });
      return;
    }

    // Navigate to order confirmation page instead of calling API
    // The API call will be handled on the order confirmation page
    
    console.log("Payment component data:", {
      shippingAddress: finalShippingAddress,
      shippingCity: finalShippingCity,
      userData,
      cartItems
    });
    
    const orderData = {
      data: {
        itemsNumber: cartItems?.cartlengh || 0,
        Subtotal: cartItems?.cart?.priceAfterDiscount || cartItems?.cart?.priceBeforeDiscount || 0,
        ShippingFees: cartItems?.freeShopping ? 0 : 25,
        TotalAmount: (cartItems?.cart?.priceAfterDiscount || cartItems?.cart?.priceBeforeDiscount || 0) + (cartItems?.freeShopping ? 0 : 25),
        ShippingAddress: finalShippingAddress,
        ShippingCity: finalShippingCity,
        customerName: userData ? `${userData.FirstName} ${userData.LastName}` : "",
        phoneNumber: userData?.Phone || "",
        cartItems: cartItems?.cartItems || [],
        DeliveryComments: deliveryComment || ""
      },
      method: choosePaymentMethod,
      card: choosePaymentMethod === "moyasar" ? tokenizeWithMoyasar() : null
    };

    // Encode the data and navigate to order confirmation
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(orderData))));
    window.location.href = `/order-confirmation?q=${encoded}`;
  };

  return (
    <div className="payment-methods-container">
      <div className="flex items-center gap-3 justify-end">
        <Image
          src="/images/payment-method/masterCardLogo.svg"
          alt="moyasar logo"
          width={60}
          height={30}
        />
        <h6 className="mb-3"> الدفع عن طريق </h6>
      </div>
      <div className="cart-payment-methods">
        {/* Telr */}
        {/* <div className="telr-container flex items-center gap-2">
          <input
            style={{ cursor: "pointer" }}
            type="radio"
            id="telr"
            name="payment"
            value="telr"
            checked={choosePaymentMethod === "telr"}
            onChange={() => selectMethod("telr")}
          />
          <label htmlFor="telr" className="cursor-pointer">
            <div className="payment-methods-telr-logos flex items-center gap-3">
              <Image src={visaLogo} alt="visa logo" width={48} height={24} />
              <Image
                src={masterCardLogo}
                alt="mastercard logo"
                width={48}
                height={24}
              />
              <Image src={madaLogo} alt="mada logo" width={48} height={24} />
            </div>
          </label>
        </div> */}

        {/* Apple Pay */}
        {/* <div className="applePay-container mt-3 flex items-center gap-2">
          <input
            style={{ cursor: "pointer" }}
            type="radio"
            id="apple"
            name="payment"
            value="apple"
            checked={choosePaymentMethod === "apple"}
            onChange={() => selectMethod("apple")}
          />
          <label htmlFor="apple" className="cursor-pointer">
            <div className="payment-method-apple-logo">
              <Image
                src={applePayLogo}
                alt="apple pay logo"
                width={64}
                height={28}
              />
            </div>
          </label>
        </div> */}

        {/* Tabby */}
        {/* <div className="tabby-container mt-3 flex items-center gap-2">
          <input
            style={{ cursor: "pointer" }}
            type="radio"
            id="tabby"
            name="payment"
            value="tabby"
            checked={choosePaymentMethod === "tabby"}
            onChange={() => selectMethod("tabby")}
            disabled={isTabbyRejected}
          />
          <label htmlFor="tabby" className="cursor-pointer">
            <div className="payment-method-tabby-logo flex items-center gap-3">
              <Image src={tabbyLogo} alt="tabby logo" width={72} height={24} />
              <div className="tabby-text text-sm text-slate-700">
                .قسّمها على 4. بدون أي فوائد، أو رسوم
              </div>
            </div>
          </label>
        </div> */}

        {/* Rejection message for Tabby */}
        {isTabbyRejected && (
          <p className="tabby-regected mt-2 text-red-600 text-sm">
            {regectedOrder}
          </p>
        )}

        {/* Moyasar */}
        <div className="moyasar-container mt-3 flex items-center gap-2 justify-end">
          <label htmlFor="moyasar" className="cursor-pointer">
            <div className="payment-method-moyasar-logo">
              <Image
                src={moyasarLogo}
                alt="moyasar logo"
                width={60}
                height={30}
              />
            </div>
          </label>
          <input
            style={{ cursor: "pointer" }}
            type="radio"
            id="moyasar"
            name="payment"
            value="moyasar"
            checked={choosePaymentMethod === "moyasar"}
            onChange={() => selectMethod("moyasar")}
          />
        </div>

        {/* Moyasar form (UI-only; tokenized on Pay) */}
        {moyasarForm && (
          <div className="flex justify-end">
            <div className="max-w-sm min-w-[260px] mt-4 shadow-md p-5 rounded-md text-right bg-white">
              <label
                htmlFor="userName"
                className="block mb-1 text-sm text-slate-600"
              >
                الاسم
              </label>
              <input
                id="userName"
                type="text"
                className="w-full text-right bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md p-2"
                placeholder="مثال : محمد"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                autoComplete="cc-name"
              />

              <label
                htmlFor="cardNumber"
                className="block mb-1 text-sm text-slate-600 mt-4"
              >
                البطاقة الإئتمانية
              </label>
              <input
                id="cardNumber"
                type="text"
                inputMode="numeric"
                className="w-full text-right bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md p-2"
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={handleCardNumberChange}
                maxLength={23}
                autoComplete="cc-number"
              />

              <div className="flex gap-4">
                <div className="w-full md:w-8/12">
                  <label
                    htmlFor="expiry"
                    className="block mb-1 text-sm text-slate-600 mt-4"
                  >
                    تاريخ الإنتهاء
                  </label>
                  <input
                    id="expiry"
                    type="text"
                    inputMode="numeric"
                    className="w-full text-right bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md p-2"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={handleExpiryChange}
                    maxLength={5}
                    autoComplete="cc-exp"
                  />
                </div>

                <div className="w-full md:w-4/12">
                  <label
                    htmlFor="cvc"
                    className="block mb-1 text-sm text-slate-600 mt-4"
                  >
                    CVC
                  </label>
                  <input
                    id="cvc"
                    type="text"
                    inputMode="numeric"
                    className="w-full text-right bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md p-2"
                    placeholder="123"
                    value={cvc}
                    onChange={handleCvcChange}
                    maxLength={4}
                    autoComplete="cc-csc"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tabby widget */}
        {showTabbyCard && (
          <div className="tabby-card-container mt-4">
            <TabbyCheckout price={tabbyPrice} />
          </div>
        )}
      </div>

              {/* Confirm actions */}
        <div className="confirm mt-5 flex items-center justify-between">
          <button
            type="button"
            className={`btn ${createOrderReaload || !choosePaymentMethod ? "opacity-30" : "opacity-100"}`}
            onClick={handlePayClick}
            disabled={createOrderReaload || !choosePaymentMethod}
            aria-busy={createOrderReaload}
          >
            {createOrderReaload ? "Loading..." : !choosePaymentMethod ? "اختر طريقة الدفع أولاً" : "إتمام الشراء"}
          </button>

        <span
          role="button"
          tabIndex={0}
          className="cursor-pointer select-none"
          onClick={() => {
            setStep(2);
            setChoosePaymentMethod("");
            setShowTabbyCard(false);
            setMoyasarForm(false);
            setNotify?.({ msg: "", success: false });
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              setStep(2);
              setChoosePaymentMethod("");
              setShowTabbyCard(false);
              setMoyasarForm(false);
              setNotify?.({ msg: "", success: false });
            }
          }}
        >
          الـرجــوع
        </span>
      </div>
    </div>
  );
};

export default Payment;
