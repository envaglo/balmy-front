import Image from "next/image";
import { BiMapPin } from "react-icons/bi";
import { HiOutlinePhone } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import Link from "next/link";
const page = () => {
  const locations = [
    {
      name: "حفر الباطن",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/dt4FsXc5bGpnEGNVA",
      address: "حي البلدية – طريق الملك فيصل",
    },
    {
      name: "تبوك",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/MHgwLk1kni9vd9an6",
      address: "حي المهرجان أ – مجمع الموسى",
    },
    {
      name: "تبوك",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/5RaqF8fHqEmJ1vJE8",
      address: "حي العليا – ميلاغرو بوتيك",
    },
    {
      name: "تبوك – شركة كبار الشخصيات",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/GfV8L8QM3oSCPtc77",
      address: "حي العليا – ميلاغرو بوتيك",
    },
    {
      name: "تبوك",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/zTtVrPVuMMpgMgwT6",
      address: "حي المروج الثاني تبوك بارك مول",
    },
    {
      name: "حائل",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/zPiA1bDzcMv6cYTE8",
      address: "حي الوسيطاء – مجمع سكوير",
    },
    {
      name: "الرياض",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "",
      address: "حي القدس – طريق الملك عبد الله",
    },
    {
      name: "الرياض",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/Sjwk3ioTVitduL5x7",
      address: "حي اليرموك –  أطياف مول",
    },
    {
      name: "نجران",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/g5EcosrBrSY9vjqA8",
      address: "حي الاثايبة -رويال سنتر",
    },
    {
      name: "جازان",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/zHYJeaEt6zLCQvib9",
      address: "حي الشاطي –  كادي مول",
    },
    {
      name: "خميس مشيط",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/FoG2AV6f2FNdGzTZ7",
      address: "حي ام سرار – طريق الأمير سلطان",
    },
    {
      name: "نجران",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "",
      address: "حي الخالدية – طريق الملك عبد العزيز",
    },
    {
      name: "نجران",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/moY6WYNPx2YnQ2xv7",
      address: "حي الفيصلية – العزام مول",
    },
    {
      name: "نجران – شركة الزي السعودي",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "",
      address: "حي الفيصلية – العزام مول",
    },
    {
      name: "الرياض",
      phone: 8003030030,
      whats: "+966920016180",
      mail: "info@perfumtc.com",
      map: "https://maps.app.goo.gl/mudezXRrTnypkDoz6",
      address: "حي قرطبة –  سعيد بن زيد",
    },
  ];

  return (
    <div className="my-5">
      {locations?.map((location, idx) => (
        <div
          key={idx}
          className="mt-4 w-full md:w-[80%] m-auto bg-gray-100 rounded-xl p-8 flex flex-col sm:flex-row justify-between items-center text-center gap-3 md:gap-0"
        >
          {/* Location */}
          <Link
            href={location?.map ? location.map : "#"}
            className="text-black"
            target="_blank"
          >
            <div className="flex flex-col items-center">
              <Image src="/images/location-image.jpg" width={80} height={60} alt="map" className="rounded-md" />
              <h3 className="text-base font-bold">الوصول للفرع</h3>
            </div>
          </Link>

          {/* Phone */}
          <div className="flex flex-col items-center">
            <HiOutlinePhone className="text-2xl" />
            <h3 className="text-base font-bold">هاتف</h3>
            <p className="mt-1">{location?.phone}</p>
          </div>

          {/* WhatsApp */}
          <div className="flex flex-col items-center">
            <FaWhatsapp className="text-2xl text-green-600" />
            <h3 className="text-base font-bold">واتساب</h3>
            <a
              href={`https://wa.me/${location?.whats.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 text-red-600"
            >
              {location?.whats}
            </a>
          </div>

          {/* Mail */}
          <div className="flex flex-col items-center">
            <HiOutlineMail className="text-2xl text-red-600" />
            <h3 className="text-base font-bold">البريد الإلكتروني</h3>
            <a href={`mailto:${location?.mail}`} className="mt-1 text-red-600">
              {location?.mail}
            </a>
          </div>

          {/* Address */}
          <div className="flex flex-col items-center w-full sm:w-[50%]">
            <BiMapPin className="text-2xl" />
            <h3 className="text-base font-bold">{location?.name}</h3>
            <p className="mt-1">{location?.address}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default page;
