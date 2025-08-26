"use client";
import { HiRefresh } from "react-icons/hi";
import { phoneLogin, sendVerificationCode } from "@/actions/Authentication";
import FormInput from "@/components/utils/FormInput/FormInput";
import { GoogleAndApple } from "@/components/utils/AuthenticationUtils/GoogleAndApple/GoogleAndApple";
import { SubmitButton } from "@/components/utils/AuthenticationUtils/SubmitButton/SubmitButton";
import NotifyComp from "@/components/utils/NotifyComp/NotifyComp";
import { useActionState, useEffect, useState } from "react";
import VerificationInput from "react-verification-input";
import SnapTrackEvents from "@/CustomHooks/SnapTrackEvents/SnapTrackEvents";
const LoginWithPhone = ({ setLoginType, setStep, setShowForm }) => {
  const [showVerificationInputs, setShowVerificationInputs] = useState(false);
  const [verificationState, setVerficationState] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const initialState = { phone: "", phoneNumber: null, success: false };
  const [phone, setPhone] = useState(null);
  const [state, submit, isPending] = useActionState(phoneLogin, initialState);
  // check verfication code
  useEffect(() => {
    setShowVerificationInputs(state.success);
  }, [state]);
  const checkVerificationCode = async (code) => {
    let result = await sendVerificationCode(state.phoneNumber, code);
    setVerficationState(result);
    if (result.success) {
      if (result.new) {
        setShowForm("register");
        localStorage.setItem("phoneOtped", state.phoneNumber);
      } else {
        localStorage.setItem("userInfo", JSON.stringify(result?.userInfo));
        SnapTrackEvents(
          "LOGIN",
          null,
          null,
          null,
          null,
          null,
          result?.userInfo?.email,
          result?.userInfo?.phone,
          null,
          null,
          null,
          result?.userInfo?.name,
          result?.userInfo?.lastName,
          result?.userInfo?.address
        );
        window.location.href = "/cart";
        setStep(2);
      }
    }
  };
  // calculate timer
  useEffect(() => {
    if (showVerificationInputs) {
      if (timeLeft <= 0) {
        setShowVerificationInputs(false);
        setTimeLeft(120)
      };
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, showVerificationInputs]);
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };
  // on change Number
  const changeNumber=()=>{
    setShowVerificationInputs(false);
    setTimeLeft(120)
  }
  return (
    <form
      className="form"
      style={{
        display: "flex",
      }}
      action={submit}
    >
      {verificationState && <NotifyComp notify={verificationState} />}
      <div className="login-phone-container flex justify-center items-center flex-col">
        <FormInput
          palceholder={"أدخل رقم الهاتف"}
          readOnly={showVerificationInputs}
          name={"phone"}
          type={"text"}
          value={phone}
          fn={setPhone}
          error={!state?.success && state?.phone}
          errorText={state?.phone}
        />
        <div className="login-email" onClick={() => setLoginType("email")}>
          <HiRefresh className="text-base" />
          <span>الدخول بالبريد الإلكتروني</span>
        </div>
      </div>

      {showVerificationInputs === true ? (
        <div className="verfication-container">
          <div className="verfication">
            <h6>أدخل رمز التحقق</h6>
            <VerificationInput
              length={4}
              validChars="0-9"
              inputProps={{ autoComplete: "one-time-code" }}
              onComplete={(value) => checkVerificationCode(value)}
              classNames={{
                container: "container",
                character: `character ${
                  verificationState.success == false && "invalid"
                }`,
                characterInactive: "character--inactive",
                characterSelected: "character--selected",
                characterFilled: "character--filled",
              }}
            />
            <div className=" text-xs flex justify-center items-center flex-row-reverse gap-1 mt-2">
              <p>يمكنك طلب كود آخر بعد</p>
              <p> {formatTime(timeLeft)}</p>
            </div>
            <div className="mt-2" onClick={()=>changeNumber()}>
              <button className="submit-button w-[70%] md:w-2/3 text-xs">
              تغيير رقم الهاتف
              </button>
              </div>
          </div>
        </div>
      ):<SubmitButton title={"التحقق من الهاتف"} loading={isPending} />}
      <GoogleAndApple pathName="/cart" title="تسجيل الدخول بإستخدام" />
    </form>
  );
};
export default LoginWithPhone;
