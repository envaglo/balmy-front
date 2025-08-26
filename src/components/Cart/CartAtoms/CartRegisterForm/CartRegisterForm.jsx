import { RegisterCart } from "@/actions/Authentication";
import FormInput from "@/components/utils/FormInput/FormInput";
import FormSelect from "@/components/utils/FormSelect/FormSelect";
import { SubmitButton } from "@/components/utils/AuthenticationUtils/SubmitButton/SubmitButton";
import { useActionState, useEffect, useState } from "react";
import SnapTrackEvents from "@/CustomHooks/SnapTrackEvents/SnapTrackEvents";
const CartRegisterForm = ({ setStep, cities, phoneOtped }) => {
  // useStates and useEffect to set initial data and rerender when it updates
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [cityId, setCityId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  let initialValue={success:false}
  const [state, submit, isPending] = useActionState(RegisterCart,initialValue);
  useEffect(()=>{
    if(state?.success){
      setStep(2);
      SnapTrackEvents(
        "SIGN_UP",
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
        state?.userInfo?.address,
      );
      localStorage.setItem("userInfo",JSON.stringify(state?.userInfo))
      window.location.href="/cart"
    }
  },[state])
  return (
    <form
      className="form register-form"
      style={{
        display: "flex",
      }}
      action={submit}
    >
      <h6 className="text-xs w-[95%]">بيانات التواصل</h6>
      <FormInput
        palceholder="البريد الإلكتروني"
        name={"Email"}
        type={"text"}
        value={email}
        fn={setEmail}
        error={!state?.success && state?.Email&&state?.Email[0]}
        errorText={state?.Email&&state?.Email[0]}
      />

      <h6 className="text-xs w-[95%]">عنوان الشحن</h6>
      <FormInput palceholder="المملكة العربية السعودية" readOnly={true} />
      <FormInput
        palceholder="الاسم الأول"
        name={"FirstName"}
        type={"text"}
        value={firstName}
        fn={setFirstName}
        error={!state?.success && state?.FirstName&&state?.FirstName[0]}
        errorText={state?.FirstName&&state?.FirstName[0]}
      />

      <FormInput
        palceholder="الاسم الآخير"
        name={"LastName"}
        type={"text"}
        value={lastName}
        fn={setLastName}
        error={!state?.success && state?.LastName&&state?.LastName[0]}
        errorText={state?.LastName&&state?.LastName[0]}
      />

      <FormInput
        palceholder="رقم الهاتف"
        readOnly
        name="Phone"
        type={"text"}
        value={phoneOtped}
      />

      <FormSelect
        name="CityID"
        value={cityId}
        fn={setCityId}
        DataToMap={cities}
        error={!state?.success && state?.CityID&&state?.CityID[0]}
        errorText={state?.CityID&&state?.CityID[0]}
      />

      <FormInput
        palceholder="عنوان الشحن"
        name={"Address"}
        type={"text"}
        value={address}
        fn={setAddress}
        error={!state?.success && state?.Address&&state?.Address[0]}
        errorText={state?.Address&&state?.Address[0]}
      />
      <FormInput
        palceholder="كلمة المرور"
        name={"password"}
        type={`${showPass ? "text" : "password"}`}
        value={password}
        fn={setPassword}
        showPass={showPass}
        setShowPass={setShowPass}
        error={!state?.success && state?.password&&state?.password[0]}
        errorText={state?.password&&state?.password[0]}
      />

      <FormInput
        palceholder="تأكيد كلمة المرور"
        name={"confirmPassword"}
        type={`${showConfirmPass ? "text" : "password"}`}
        value={confirmPassword}
        fn={setConfirmPassword}
        showPass={showConfirmPass}
        setShowPass={setShowConfirmPass}
        error={!state?.success && state?.confirmPassword&&state?.confirmPassword[0]}
        errorText={state?.confirmPassword&&state?.confirmPassword[0]}
      />
      <SubmitButton title={"إنشاء الحساب والتقدم للشحن"} loading={isPending} />
    </form>
  );
};
export default CartRegisterForm;
