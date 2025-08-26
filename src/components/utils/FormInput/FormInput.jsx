import { AiOutlineEyeInvisible,AiOutlineEye   } from "react-icons/ai";
const FormInput = ({
  dashboard,
  palceholder,
  label,
  readOnly,
  name,
  type,
  value,
  fn,
  showPass,
  setShowPass,
  error,
  errorText,
}) => {
  return (
    <div className={`${dashboard?"w-[100%] md:w-[49%]":"w-full md:w-[95%]"} text-right`}>
     {label&& <label className="text-sm mb-1">{label}</label>}
      <div className="relative">
      <input
        readOnly={readOnly}
        name={name}
        type={type}
        value={value}
        placeholder={palceholder}
        onChange={(e) => fn(e.target.value)}
        style={{direction:"rtl"}}
        className={`outline-none ${readOnly ? "opacity-50" : "opacity-100"} border-[1px] border-solid w-full text-xs pr-1 py-2 rounded-md  ${error?"border-errorColor":"border-borderColor"}`}
      />

      {(name == "password" || name == "confirmPassword") && (
        <>
        {showPass?
          <AiOutlineEye  className="absolute left-3 top-[9px] text-base cursor-pointer" onClick={() => setShowPass(!showPass)}/>
          :
          <AiOutlineEyeInvisible className="absolute left-3 top-[9px] text-base cursor-pointer" onClick={() => setShowPass(!showPass)}/>
        }
        </>
      )}
      </div>

      {error && (
        <div className="w-100 text-center mt-1 text-xs text-errorColor">
          {typeof errorText == [] ? errorText[0] : errorText}
        </div>
      )}


    </div>
  );
};
export default FormInput;