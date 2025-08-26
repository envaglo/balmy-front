import Image from "next/image"
import logo from "@/assets/images/logo.webp"
import "./FormHead.css"
export const FormHead = ({title}) => {
  return (
    <div className="form-head">
          <div className="logo">
           <Image
           src={logo}
            alt="balmy logo"
            width={100}
            height={100}

           />
          </div>
          <div className="login-title text-lg font-bold mt-3">{title}</div>
        </div>
  )
}
