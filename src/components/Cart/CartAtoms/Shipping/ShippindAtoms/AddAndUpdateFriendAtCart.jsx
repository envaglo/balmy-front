import FormInput from "@/components/utils/FormInput/FormInput";
import FormSelect from "@/components/utils/FormSelect/FormSelect";
import GetAndUpdateFriendInfoHook from "@/CustomHooks/DashboardHooks/GetAndUpdateFriendInfoHook";

const AddAndUpdateFriendAtCart = ({
  setAddFriend,
  edditFriendInfo,
  setEdditFriendInfo,
  type,
  friendData,
  cities,
}) => {
  let where = "cart";
  const [
    friendID,
    setFriendID,
    friendName,
    setFriendName,
    friendPhone,
    setPhone,
    friendAddress,
    setFriendAddress,
    friendCityID,
    setFriendCityID,
    editAddress,
    setEditAddress,
    showSuccesText,
    setShowSuccesText,
    showDeletePopup,
    setShowDeletePopup,
    state,
    submit,
    isPending,
    handleClose,
    handleDeleteFriend,
  ] = GetAndUpdateFriendInfoHook(
    where,
    type,
    friendData,
    undefined,
    setEdditFriendInfo,
    setAddFriend
  );
  return (
    <form action={submit} className="items-center">
      <div
        className="eddit-address"
        onClick={() => setEdditFriendInfo(!edditFriendInfo)}
      >
        {edditFriendInfo == true && <span>إلغاء التعديل</span>}
      </div>
      <input type="hidden" name="friendID" value={friendID} />
      <FormInput
          label={"إسم الصديق"}
          placeholder={"أدخل إسم الصديق"}
          name={"friendName"}
          type={"text"}
          value={friendName}
          fn={setFriendName}
          error={!state?.success && state?.friendName}
          errorText={state?.friendName}
        />
      <FormInput
          label={"رقم الهاتف"}
          placeholder={"أدخل رقم الهاتف"}
          name={"friendPhone"}
          type={"text"}
          value={friendPhone}
          fn={setPhone}
          error={!state?.success && state?.friendPhone}
          errorText={state?.friendPhone}
        />

      <FormSelect
        label="المدينة"
        name="cityId"
        value={friendCityID}
        fn={setFriendCityID}
        DataToMap={cities}
        error={!state?.success && state?.cityId}
        errorText={state?.cityId}
      />

<FormInput
          label={"العنوان"}
          placeholder={"العنوان بالتفصيل"}
          name={"friendAddress"}
          type={"text"}
          value={friendAddress}
          fn={setFriendAddress}
          error={!state?.success && state?.friendAddress}
          errorText={state?.friendAddress}
        />
      
        {type == "add" ? (
          <div className="btn-container flex justify-between items-center flex-row-reverse">
            <button
              disabled={isPending}
              style={{
                pointerEvents: isPending ? "none" : "all",
                opacity: isPending ? ".4" : "1",
              }}
            >
              الإضافة
            </button>
            <p className="btn" onClick={() => setAddFriend(false)}>
              الرجوع
            </p>
            </div>
        ) : (
          <button
            disabled={isPending}
            style={{pointerEvents: isPending ? "none" : "all",}}
            className={`text-sm rounded ${isPending?"opacity-40":"opacity-100"}`}
          >
            حفظ التعديلات
          </button>
        )}
      
    </form>
  );
};

export default AddAndUpdateFriendAtCart;
