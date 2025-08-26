"use client";
import Link from "next/link";
import "./Footer.css";
import { useState } from "react";
import { FaPlus } from "react-icons/fa";
export default function FooterAccordion({ text, props }) {
  let [open, setOpen] = useState(false);
  return (
    <div className="border-t-[1px] border-t-solid border-t-whiteColor py-1">
      <div
        onClick={() => {
          setOpen(!open);
        }}
        className="flex cursor-pointer list-none items-center justify-between py-2 text-lg font-medium text-secondary-900 group-open:text-primary-500"
      >
        <div>
          <FaPlus
            className={`icon  text-sm ${
              open ? "opened-icon" : "closed-icon"
            } text-whiteColor opacity-[0.6]`}
          />
        </div>
        <h6 className="text-right opacity-[0.6] text-sm md:text-md text-whiteColor">
          {text}
        </h6>
      </div>

      <div
        className={` ${
          open ? "open-accordion" : "close-accordion"
        }  text-secondary-500 overflow-hidden `}
      >
        <ul>
          {props.map((link, index) => {
            return (
              <li key={index} className="text-right">
                <Link href={link.href} className="text-whiteColor">
                  <p className=" text-right text-sm mb-1 hover:text-darkOrange hover:translate-x-[-5px] cursor-pointer ">
                    {link.text || link.icon}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
