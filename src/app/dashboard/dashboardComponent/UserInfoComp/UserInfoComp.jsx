"use client";
import "./UserInfoComp.css";
import FormInput from "../../../../components/utils/FormInput/FormInput";
import FormSelect from "../../../../components/utils/FormSelect/FormSelect";
import GetAndUpdateUserInfoHook from "@/CustomHooks/DashboardHooks/GetAndUpdateUserInfoHook";
export default function UserInfoComp({ userInfo, citiesData }) {
  const [
    state,
    submit,
    isPending,
    firstName,
    lastName,
    email,
    phone,
    address,
    cityId,
    setFirstName,
    setLastName,
    setEmail,
    setPhone,
    setAddress,
    setCityId,
  ] = GetAndUpdateUserInfoHook(userInfo);
  return (
    <section className="personal-profile-container min-h-[70vh]">
      <div className="personal-profile-content w-[90%] lg:w-[70%]">
        <form className="personal-profile-form " action={submit}>
          <div className="top flex-row-reverse">
            <div
              className="text-center text-green-600 text-base"
              style={{ flex: "1 1 0%" }}
            >
              {state?.success && "تم تحديث البيانات"}
            </div>

            <button
              type="submit"
              disabled={isPending}
              style={{
                pointerEvents: !isPending ? "all" : "none",
                opacity: !isPending ? "1" : ".4",
              }}
            >
              تحديث
            </button>
          </div>
          <div className="form-container w-full gap-2 md:gap-y-8 md:gap-x-3">
            <FormInput
              dashboard
              label={"الاسم الأول"}
              name={"firstName"}
              type={"text"}
              value={firstName}
              fn={setFirstName}
              error={!state?.success && state?.firstName}
              errorText={state?.firstName}
            />

            <FormInput
              dashboard
              label={"الاسم الأخير"}
              name={"lastName"}
              type={"text"}
              value={lastName}
              fn={setLastName}
              error={!state?.success && state?.lastName}
              errorText={state?.lastName}
            />

            <FormInput
              dashboard
              label={"البريد الإلكتروني"}
              name={"email"}
              type={"text"}
              value={email}
              fn={setEmail}
              error={!state?.success && state?.email}
              errorText={state?.email}
            />

            <FormInput
              dashboard
              label={"رقم الهاتف"}
              name={"phone"}
              type={"text"}
              value={phone}
              fn={setPhone}
              error={!state?.success && state?.phone}
              errorText={state?.phone}
            />

            <FormInput
              dashboard
              readOnly
              label={"الدولة"}
              type={"text"}
              palceholder="المملكة العربية السعودية"
            />
            <FormSelect
              dashboard
              label="المدينة"
              name="cityId"
              value={cityId}
              fn={setCityId}
              DataToMap={citiesData}
              error={!state?.success && state?.cityId}
              errorText={state?.cityId}
            />
            <FormInput
              dashboard
              label={"العنوان بالتفصيل"}
              name={"address"}
              type={"text"}
              value={address}
              fn={setAddress}
              error={!state?.success && state?.address}
              errorText={state?.address}
            />
          </div>
        </form>
      </div>
    </section>
  );
}
