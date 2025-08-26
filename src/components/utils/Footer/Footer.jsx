"use client";
import "./Footer.css";
import Link from "next/link";
import { useState } from "react";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";
export default function Footer() {
  const [openItems, setOpenItems] = useState(new Set());

  const termsLinks = [
    {
      text: "شروط و أحكام الموقع",
      href: "/terms-policies/terms-conditions-site",
    },
    {
      text: "شروط و أحكام البيع",
      href: "/terms-policies/terms-conditions-sale",
    },
    {
      text: "سياسة الخصوصية",
      href: "/terms-policies/privacy-policy",
    },
    {
      text: "(cookies) سياسة ملفات الإرتباط",
      href: "/terms-policies/cookie-policy",
    },
  ];

  const aboutUs = [
    {
      text: "من نحن",
      href: "/about",
    },
    {
      text: "وظائف بالمي",
      href: "/jobs",
    },
  ];

  const services = [
    {
      href: "/services/contact-us",
      text: "تواصل معنا",
    },
    {
      href: "/services/shipping-info",
      text: "معلومات الشحن",
    },
    {
      href: "/services/returns-and-refunds",
      text: "الإستبدال و الإسترجاع",
    },
    {
      href: "/services/faq",
      text: "(FAQ) الأسئلة الأكثر شيوعاََ",
    },
  ];

  const accordionData = [
    {
      id: "terms",
      title: "البنود القانونية",
      links: termsLinks,
    },
    {
      id: "about",
      title: "تعرف علينا أكثر",
      links: aboutUs,
    },
    {
      id: "services",
      title: "بخدمتكم",
      links: services,
    },
  ];

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <footer className="footer bg-blackColor flex justify-center">
      <div className="p-6 mb-20 lg:mb-0 flex flex-col sm:flex-row  gap-y-8 w-full lg:w-[80%]">
        <div className="houres flex flex-col gap-2.5 text-whiteColor w-full text-right sm:text-left">
          <h5 className="opacity-[0.6] ">ساعات العمل</h5>
          <p>طوال أيام الأسبوع</p>
          <p>من 9 ص - إلي 11:30 ص</p>
          <p>من 3:30 م - إلي 11:30 م</p>
        </div>

        <div className="contact flex flex-col gap-2.5 text-whiteColor w-full text-right sm:text-center">
          <h5 className="opacity-[0.6]">كيف تصل إلينا</h5>
          <Link href="/locations" className="text-white">
            <p>خريطه الموقع</p>
          </Link>

          <Link href="tel:+966920016180⁩" className="text-whiteColor">
            +966-92-001-6180⁩
          </Link>
        </div>

        <div className="accordion w-full text-right flex justify-content-end">
          <div className="w-full lg:max-w-[250px]">
            {accordionData.map((item) => {
              const isOpen = openItems.has(item.id);

              return (
                <div
                  key={item.id}
                  className=" overflow-hidden transition-all duration-200 hover:shadow-lg "
                >
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-1 text-right flex justify-between items-center transition-colors duration-150 bg-transparent group"
                    aria-expanded={isOpen}
                  >
                    <span className="flex-shrink-0 text-white group-hover:text-newIdentityColor">
                      {isOpen ? (
                        <BiChevronUp className="w-5 h-5 transition-transform duration-200" />
                      ) : (
                        <BiChevronDown className="w-5 h-5 transition-transform duration-200" />
                      )}
                    </span>
                    <span className="text-lg font-semibold text-white pl-4 group-hover:text-newIdentityColor">
                      {item.title}
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-6 pb-4 border-t border-gray-100 pt-4">
                      <ul className="space-y-3">
                        {item.links.map((link, index) => (
                          <li
                            key={index}
                            className="hover:text-newIdentityColor"
                          >
                            <a
                              href={link.href}
                              className="transition-colors duration-200 block py-1 text-whiteColor hover:text-newIdentityColor"
                            >
                              {link.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
