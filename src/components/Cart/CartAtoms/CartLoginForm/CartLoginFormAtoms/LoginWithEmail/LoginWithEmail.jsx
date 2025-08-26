import { HiRefresh } from "react-icons/hi";
import FormInput from "@/components/utils/FormInput/FormInput";
import { GoogleAndApple } from "@/components/utils/AuthenticationUtils/GoogleAndApple/GoogleAndApple";
import { SubmitButton } from "@/components/utils/AuthenticationUtils/SubmitButton/SubmitButton";
import LoginHook from "@/CustomHooks/AuthHooks/LoginHook";
import Link from "next/link";
import { useEffect, useState } from "react";
import SnapTrackEvents from "@/CustomHooks/SnapTrackEvents/SnapTrackEvents";
import NotifyComp from "@/components/utils/NotifyComp/NotifyComp";
const LoginWithEmail = ({ setLoginType }) => {
  const [emailOrPhone, setEmailOrPhone] = useState(null);
  const [password, setPassword] = useState(null);
  const [state, submit, isPending, showPass, setShowPass] = LoginHook();

  useEffect(() => {
    if (state.success) {
      localStorage.setItem("userInfo", JSON.stringify(state?.userInfo));
      SnapTrackEvents(
        "LOGIN",
        null,
        null,
        null,
        null,
        null,
        state?.userInfo?.email,
        state?.userInfo?.phone,
        null,
        null,
        null,
        state?.userInfo?.name,
        state?.userInfo?.lastName,
        state?.userInfo?.address
      );
      window.location.href = "/cart";
    }
  }, [state]);
  return (
    <form
      className="form"
      style={{
        display: "flex",
      }}
      action={submit}
    >
      {state?.success ==false && <NotifyComp notify={state} />}
      <FormInput
        palceholder={"البريد الإلكتروني أو رقم الهاتف"}
        name={"email_or_phone"}
        type={"text"}
        value={emailOrPhone}
        fn={setEmailOrPhone}
        error={state?.email && state?.email[0]}
        errorText={state?.email && state?.email[0]}
      />
      <FormInput
        palceholder="كلمة المرور"
        name={"password"}
        type={`${showPass ? "text" : "password"}`}
        value={password}
        fn={setPassword}
        showPass={showPass}
        setShowPass={setShowPass}
        error={state?.pass && state?.pass[0]}
        errorText={state?.pass && state?.pass[0]}
      />
      <div className="forgot-password-and-login-email-container">
        <div className="forgot-password-link">
          <Link href="/forgot-password" style={{ textDecoration: "none" }}>
            هل نسيت كلمة السر؟
          </Link>
        </div>

        <div className="login-email" onClick={() => setLoginType("phone")}>
          <HiRefresh className="text-base" />
          <span>الدخول برقم الهاتف</span>
        </div>
      </div>

      <SubmitButton title={"الدخول والتقدم للشحن"} loading={isPending} />
      <GoogleAndApple pathName="/cart" title="تسجيل الدخول بإستخدام" />
    </form>
  );
};
export default LoginWithEmail;
