const FormSelect = ({
  label,
  dashboard,
  disabled,
  name,
  value,
  fn,
  DataToMap,
  error,
  errorText,
}) => {
  return (
    <div className={`${dashboard ? "w-[100%] md:w-[49%]" : "w-full md:w-[95%]"} text-right`}>
      {label && <label className="text-sm mb-1">{label}</label>}
      <select
        disabled={disabled}
        name={name}
        value={value}
        onChange={(e) => fn(e.target.value)}
        className={`outline-none border-[1px] border-solid w-full text-xs p-1 rounded-md  ${
          error ? "border-errorColor" : "border-borderColor"
        }`}
        style={{ direction: "rtl" }}
      >
        <option value="0">إختر مدينة</option>
        {DataToMap &&
          DataToMap?.data.map((city) => (
            <option key={city.id} value={city.id}>
              {city.nameAr}
            </option>
          ))}
      </select>
      {error && (
        <div className="w-100 text-center mt-1 text-xs text-errorColor">{errorText}</div>
      )}
    </div>
  );
};
export default FormSelect;