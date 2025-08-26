"use client";

import { SubmitButton } from "@/components/utils/AuthenticationUtils/SubmitButton/SubmitButton";
import Link from "next/link";
import { useActionState, useState } from "react";
import { forgotPassword } from "@/actions/Authentication";
import FormInput from "@/components/utils/FormInput/FormInput";
import FormContainer from "./FormContainer";
export default function ForgotPasswordComp() {
  
  const [email, setEmail] = useState(null);
  const initialState = { message: "", success: false };
  const [state, submit, isPending] = useActionState(
    forgotPassword,
    initialState
  );

  return (
    <FormContainer
      title={"إعادة تعيين كلمةالمرور"}
      errorMsg={!state?.success && state?.data?.message}
    >
      {state.success == false ? (
        <form
          className="form flex flex-col justify-center items-center gap-5"
          action={submit}
        >
          <div className="notify">
            <p className="text-base">
              أدخل عنوان البريد الإلكتروني الخاص بك وسنرسل لك رابط إعادة تعيين
              كلمة المرور.
            </p>
          </div>
          <FormInput
            name="email"
            type={"text"}
            palceholder={"أدخل البريد الإلكتروني"}
            value={email}
            fn={setEmail}
            error={!state?.success && state?.message}
            errorText={state?.message}
          />
          <SubmitButton title={"إرسال الرابط"} loading={isPending} />
        </form>
      ) : (
        <p className="text-base mb-2">
          تحقق من بريدك الإلكتروني للحصول على رابط لإعادة تعيين كلمة المرور
          الخاصة بك. إذا لم يظهر خلال بضع دقائق، فتحقق من مجلد الرسائل غير
          المرغوب فيها
        </p>
      )}
      <Link href="/login" style={{ color: "unset", textDecoration: "none" }}>
        <div className="icon-arrow-up-left2 text-3xl opacity-50 absolute bottom-1 left-5 cursor-pointer transform -rotate-45 transition-all duration-300 hover:left-1"></div>
      </Link>
    </FormContainer>
  );
}
