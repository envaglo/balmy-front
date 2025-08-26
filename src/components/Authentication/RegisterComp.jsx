"use client";

import Link from "next/link";
import { SubmitButton } from "@/components/utils/AuthenticationUtils/SubmitButton/SubmitButton";
import { GoogleAndApple } from "@/components/utils/AuthenticationUtils/GoogleAndApple/GoogleAndApple";
import { FormFooter } from "@/components/utils/AuthenticationUtils/FormFooter/FormFooter";
import { useActionState, useEffect, useState } from "react";
import { Register } from "@/actions/Authentication";
import FormInput from "@/components/utils/FormInput/FormInput";
import FormContainer from "./FormContainer";
import SnapTrackEvents from "@/CustomHooks/SnapTrackEvents/SnapTrackEvents";
import { redirect } from "next/navigation";

export default function RegisterComp() {

  const [firstName, setFirstName] = useState(null);
  const [lastName, setLastName] = useState(null);
  const [email, setEmail] = useState(null);
  const [phone, setPhone] = useState(null);
  const [password, setPassword] = useState(null);
  const [confirmPassword, setConfirmPassword] = useState(null);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [state, submit, isPending] = useActionState(Register);

  useEffect(() => {
    if (state?.success) {
      SnapTrackEvents(
        "SIGN_UP",
        null,
        null,
        null,
        null,
        null,
        email,
        phone,
        null,
        null,
        null,
        firstName,
        lastName,
        null
      );
      redirect("/login");
    }
  }, [state]);
  return (
    <FormContainer
      title={"إنشاء حساب جديد"}
      errorMsg={!state?.success && state?.data?.message}
    >
      <form
        className="form flex flex-col justify-center items-center gap-3"
        action={submit}
      >
        <FormInput
          name="FirstName"
          type={"text"}
          palceholder={"الاسم الأول"}
          value={firstName}
          fn={setFirstName}
          error={state?.FirstName && state?.FirstName[0]}
          errorText={state?.FirstName && state?.FirstName[0]}
        />
        <FormInput
          name="LastName"
          type={"text"}
          palceholder={"الاسم الأخير"}
          value={lastName}
          fn={setLastName}
          error={state?.LastName && state?.LastName[0]}
          errorText={state?.LastName && state?.LastName[0]}
        />
        <FormInput
          name="Email"
          type={"text"}
          palceholder={"البريد الإلكتروني"}
          value={email}
          fn={setEmail}
          error={state?.Email && state?.Email[0]}
          errorText={state?.Email && state?.Email[0]}
        />
        <FormInput
          name="Phone"
          type={"text"}
          palceholder={"رقم الهاتف مثال (*******05)"}
          value={phone}
          fn={setPhone}
          error={state?.Phone && state?.Phone[0]}
          errorText={state?.Phone && state?.Phone[0]}
        />

        <FormInput
          palceholder="كلمة المرور"
          name={"password"}
          type={`${showPass ? "text" : "password"}`}
          value={password}
          fn={setPassword}
          showPass={showPass}
          setShowPass={setShowPass}
          error={state?.password && state?.password[0]}
          errorText={state?.password && state?.password[0]}
        />
        <FormInput
          palceholder={"تأكيد كلمة المرور"}
          name={"confirmPassword"}
          type={`${showConfirmPass ? "text" : "password"}`}
          value={confirmPassword}
          fn={setConfirmPassword}
          showPass={showConfirmPass}
          setShowPass={setShowConfirmPass}
          error={state?.confirmPassword && state?.confirmPassword[0]}
          errorText={state?.confirmPassword && state?.confirmPassword[0]}
        />
        <div className="security flex flex-col gap-2 ">
          <p>بالنقر علي &quot;إنشاء حساب&quot; فإنك توافق على </p>
        <div>
        <Link href="/" style={{ textDecoration: "none" }} >
            سياسة الخصوصية ,{" "}
          </Link>
          <Link href="/" style={{ textDecoration: "none" }}>
            شروط الخدمة ,{" "}
          </Link>
          <Link href="/" style={{ textDecoration: "none" }}>
            تلقي الأخبار والإشعارات
          </Link>
        </div>
        </div>
        <SubmitButton title={"إنشاء الحساب"} loading={isPending} />
      </form>
      <GoogleAndApple pathName="/" title="تسجيل الدخول بإستخدام" />
      <FormFooter
        link="/login"
        title="تسجيل الدخول"
        subTitle="لدي حساب بالفعل؟"
      />
    </FormContainer>
  );
}
