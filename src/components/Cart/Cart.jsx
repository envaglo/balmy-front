"use client";

import "./Cart.css";
import { Row, Col, Container } from "react-bootstrap";
import CartItems from "./CartAtoms/CartItems/CartItems";
import EmptyData from "../utils/EmptyData/EmptyData";
import { useMainContext } from "@/Context/MainContext";
import { useEffect, useMemo, useState } from "react";
import DeletePopup from "../utils/DeletePopup/DeletePopup";
import CartSteps from "./CartAtoms/CartSteps/CartSteps";
import CartLoginForm from "./CartAtoms/CartLoginForm/CartLoginForm";
import { getIsLogin } from "@/actions/Authentication";
import CartRegisterForm from "./CartAtoms/CartRegisterForm/CartRegisterForm";
import Shipping from "./CartAtoms/Shipping/Shipping";
import Coupon from "./CartAtoms/Coupon/Coupon";
import NotifyComp from "../utils/NotifyComp/NotifyComp";
import Payment from "./CartAtoms/Payment/Payment";
import {
  createOrderServer,
  petchPexilApi,
  useCoupone,
} from "@/actions/CartActions";
import { useRouter } from "next/navigation";

export default function Cart({ cities, userData, friendData }) {
  const router = useRouter();
  const [notify, setNotify] = useState({ msg: "", success: false });
  const [showTabbyCard, setShowTabbyCard] = useState(false);
  const [deleteItemPopup, showDeleteItemPopup] = useState(false);
  const [itemDelete, setItemDelete] = useState(null);
  const [step, setStep] = useState(1);
  const [showForm, setShowForm] = useState("login");
  const [phoneOtped, setPhoneOtped] = useState(null);
  const [shippingAddress, setShippingAddress] = useState(null);
  const [shippingCity, setShippingCity] = useState(null);
  const [deliveryComment, setDeliveryComment] = useState("");
  const [choosePaymentMethod, setChoosePaymentMethod] = useState("");
  const [createOrderReaload, setCreateOrderReaload] = useState(false);
  let regectedOrder = null;
  const { cartData, removeFromCart, cartReload, setCartReload } =
    useMainContext();
  const [couponName, setCouponName] = useState("");
  useEffect(() => {
    setCouponName(cartData?.cart?.coupon || "");
  }, [cartData?.cart?.coupon]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const readPhone = () => setPhoneOtped(localStorage.getItem("phoneOtped"));
    readPhone();
    const onStorage = (e) => e.key === "phoneOtped" && readPhone();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  useEffect(() => {
    (async () => {
      try {
        const token = await getIsLogin();
        setStep(token ? 2 : 1);
      } catch {
        setStep(1);
      }
    })();
  }, []);

  // delete popup
  const onShowItemPopup = (cart) => {
    showDeleteItemPopup(true);
    setItemDelete(cart);
  };

  // add coupon
  const addCoupon = async () => {
    setCartReload(true);
    try {
      if (couponName.trim() === "") {
        setNotify({ msg: "أدخل قيمة الكوبون", success: false });
        return;
      }
      const couponeData = await useCoupone(couponName.trim());
      const msg = couponeData?.message || "";

      if (msg.includes("Coupon applied successfully")) {
        setNotify({ msg: "تم تطبيق الكوبون بنجاح", success: true });
      } else if (
        msg.includes("This coupon is already taken before") ||
        msg.includes("Coupon not found or expired")
      ) {
        setNotify({
          msg: "هذا الكوبون منتهى الصلاحية أو تم إستخدامه من قبل",
          success: false,
        });
      } else {
        setNotify({ msg: msg || "تعذر تطبيق الكوبون", success: false });
      }
    } finally {
      setCartReload(false);
    }
  };

  const hasItems = useMemo(
    () =>
      Boolean(
        cartData &&
          Array.isArray(cartData?.cartItems) &&
          cartData.cartItems.length > 0
      ),
    [cartData]
  );
  const createOrder = async (moyaArg) => {
    setCreateOrderReaload(true);
    try {
      if (!choosePaymentMethod) {
        setNotify({ msg: "من فضلك إختر طريقة الدفع", success: false });
        return;
      }
      const moyasarCard =
        moyaArg && typeof moyaArg === "object" && "moyasarToken" in moyaArg
          ? moyaArg.moyasarToken
          : moyaArg;

      const result = await createOrderServer(
        shippingAddress,
        shippingCity,
        deliveryComment,
        choosePaymentMethod,
        moyasarCard
      );
      const firstError =
        result?.data?.url?.original?.errors?.[0] ??
        result?.data?.errors?.[0] ??
        result?.error;

      if (firstError) {
        const msg =
          typeof firstError === "string"
            ? firstError
            : JSON.stringify(firstError);
        setNotify({ msg, success: false });
        return;
      }
      const status = result?.status;
      const payload = { ...(result?.data || {}), method: choosePaymentMethod };
      const trxUrl =
        result?.data?.transaction_url ||
        result?.data?.source?.transaction_url ||
        result?.transaction_url;

      if (trxUrl) {
        window.location.href = trxUrl;
        return;
      }
      if (status === 200 || status === 201) {
        setNotify({ msg: "تم إنشاء الطلب بنجاح", success: true });
        const encoded = btoa(
          unescape(encodeURIComponent(JSON.stringify(payload)))
        );
        setTimeout(() => router.push(`/checkout?q=${encoded}`), 1500);
        return;
      }
      if (status != 200 || status != 201) {
        console.log(payload);
      }
      setNotify({
        msg: "تعذر إنشاء الطلب حالياً. يرجى المحاولة لاحقاً",
        success: false,
      });
    } finally {
      setCreateOrderReaload(false);
    }
  };

  return (
    <div className="cart-page min-h-[80vh] py-10 lg:py-20">
      <Container>
        {/* 👇 الإشعار يظهر دائمًا بغض النظر عن الخطوة */}
        {notify.msg !== "" && (
          <div className="mb-3">
            <NotifyComp notify={notify} />
          </div>
        )}

        {hasItems ? (
          <div className="cart-content">
            <Row>
              <Col className="col-12 col-lg-7">
                <CartItems
                  cartItems={cartData}
                  cartReload={cartReload}
                  onShowItemPopup={onShowItemPopup}
                  setShowTabbyCard={setShowTabbyCard}
                  step={step}
                />
              </Col>

              <Col className="col-12 col-sm-8 offset-sm-2 col-lg-5 offset-lg-0">
                <div className="right">
                  {/* Steps */}
                  <CartSteps step={step} />

                  {/* Auth / Register */}
                  {step === 1 && (
                    <div className="login-register-cart">
                      {showForm === "login" || !phoneOtped ? (
                        <CartLoginForm
                          setStep={setStep}
                          setShowForm={setShowForm}
                        />
                      ) : (
                        <CartRegisterForm
                          setStep={setStep}
                          cities={cities}
                          phoneOtped={phoneOtped}
                        />
                      )}
                    </div>
                  )}

                  {/* Shipping */}
                  {step === 2 && (
                    <Shipping
                      cartItems={cartData}
                      userData={userData}
                      friendData={friendData}
                      cities={cities}
                      shippingCity={shippingCity}
                      setStep={setStep}
                      deliveryComment={deliveryComment}
                      setDeliveryComment={setDeliveryComment}
                      setShippingCity={setShippingCity}
                      setShippingAddress={setShippingAddress}
                      notify={notify}
                      setNotify={setNotify}
                    />
                  )}

                  {/* Payment */}
                  {step === 3 && (
                    <div>
                      {/* Coupon */}
                      <Coupon
                        addCoupon={addCoupon}
                        setShowTabbyCard={setShowTabbyCard}
                        couponName={couponName}
                        setCouponName={setCouponName}
                      />

                      {/* Pay */}
                      <Payment
                        choosePaymentMethod={choosePaymentMethod}
                        setChoosePaymentMethod={setChoosePaymentMethod}
                        showTabbyCard={showTabbyCard}
                        setShowTabbyCard={setShowTabbyCard}
                        regectedOrder={regectedOrder}
                        cartItems={cartData}
                        createOrder={createOrder}
                        setStep={setStep}
                        setNotify={setNotify}
                        createOrderReaload={createOrderReaload}
                        shippingAddress={shippingAddress}
                        shippingCity={shippingCity}
                        deliveryComment={deliveryComment}
                        userData={userData}
                      />
                    </div>
                  )}
                </div>
              </Col>
            </Row>
          </div>
        ) : (
          <EmptyData
            text="لا يوجد منتجات في السلة"
            style={{ height: "45vh", padding: "0px" }}
          />
        )}
      </Container>
      {deleteItemPopup && (
        <DeletePopup
          title={
            itemDelete?.product
              ? itemDelete?.product?.Name
              : itemDelete?.CollectionName
          }
          onDelete={() => {
            removeFromCart(itemDelete?.CartItemID);
            showDeleteItemPopup(false);
          }}
          onClose={() => showDeleteItemPopup(false)}
        />
      )}
    </div>
  );
}
