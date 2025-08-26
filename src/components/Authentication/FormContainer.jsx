import { FormHead } from "../utils/AuthenticationUtils/FormHead/FormHead"

const FormContainer = ({title,errorMsg,children}) => {
  
  return (
    <section className="login-section flex justify-center items-center py-8">
      <div className="login bg-white bg-gradient-to-t from-white via-[#f6f6f6] to-white w-[300px] xxs:w-[400px] border-[1px] border-solid border-borderColor text-center py-9 px-5 rounded-lg text-xs relative">
      <div className="msg absolute top-1 left-0 right-0 text-errorColor text-sm font-semibold">{errorMsg}</div>
        <FormHead title={title} />
        {children}
      </div>
    </section>
  )
}

export default FormContainer