import Link from "next/link";
import whatsAppImage from "../../../public/images/whatsApp.jpg";
import Image from "next/image";
const WhatsApp = () => {
  return (
    <Link
      href="https://wa.me/+966920016180"
      target="_blank"
      className="hidden lg:block"
    >
      <Image
        alt="balmy whats app "
        className="fixed left-3 bottom-20 lg:bottom-10 rounded-lg z-50 contrast-[120%] custom-bounce-element"
        src={whatsAppImage.src}
        width={60}
        height={60}
      />
    </Link>
  );
};

export default WhatsApp;
