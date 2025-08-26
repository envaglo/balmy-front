"use client";

import Link from "next/link";
import { FormFooter } from "@/components/utils/AuthenticationUtils/FormFooter/FormFooter";
import { SubmitButton } from "@/components/utils/AuthenticationUtils/SubmitButton/SubmitButton";
import LoginHook from "@/CustomHooks/AuthHooks/LoginHook";
import { useEffect, useState } from "react";
import FormInput from "@/components/utils/FormInput/FormInput";
import FormContainer from "./FormContainer";
import SnapTrackEvents from "@/CustomHooks/SnapTrackEvents/SnapTrackEvents";

export default function LoginComp() {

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
      window.location.href = "/";
    }
  }, [state]);
  
  return (
    <div className="min-h-[85vh] flex justify-center items-center">
      <FormContainer
        title={"تسجيل الدخول"}
        errorMsg={!state?.success && state?.msg}
      >
        <form
          className="form flex flex-col justify-center items-center gap-3 w-full"
          action={submit}
        >
          <FormInput
            name="email_or_phone"
            type={"text"}
            palceholder={"البريد الإلكتروني أو رقم الهاتف"}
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
          <div className="forgot-password-link w-full px-1.5 w- text-right">
            <Link href="/forgot-password" className="text-blue-700">
              هل نسيت كلمة السر؟
            </Link>
          </div>
          <SubmitButton title={"تسجيل الدخول"} loading={isPending} />
        </form>
        {/* <GoogleAndApple pathName="/" title="تسجيل الدخول بإستخدام" /> */}
        <FormFooter
          link="/register"
          title="إنشاء حساب جديد"
          subTitle="ليس لديك حساب؟"
        />
      </FormContainer>
    </div>
  );
}
