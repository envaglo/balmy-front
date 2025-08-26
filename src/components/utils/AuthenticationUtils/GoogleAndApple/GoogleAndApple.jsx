import "./GoogleAndApple.css";
import Image from "next/image";
import apple from "../../../../../public/images/login/apple.png";
import google from "../../../../../public/images/login/google.png";
import { signIn } from "next-auth/react";
export const GoogleAndApple = ({ pathName, title }) => {
  return (
    <div className="google-apple-container">
      {/* <div className="google-apple-title">{title}</div> */}
      <div className="google-apple">
        {/* <div className="google shadow-md cursor-pointer flex justify-center items-center flex-row-reverse gap-2 p-2 rounded-lg bg-whiteColor" onClick={() => signIn("google", { callbackUrl: pathName })}>
          <p className="text-xs">تسجيل الدخول بإستخدام</p>
          <Image
            src={google}
            alt="frada"
            width={15}
            height={15}
            
          />
        </div> */}
        {/* <Image src={apple} alt="frada" /> */}
      </div>
    </div>
  );
};
