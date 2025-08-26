import Link from "next/link";
import { usePathname } from "next/navigation";
export default function LinksMap({ data, openDrawer, flex }) {
  const pathName = usePathname();
  return (
    <div className={`top-links flex flex-col gap-3  w-full  ${flex}`}>
      {data.map((link, index) => {
        return (
          <Link
            key={index}
            href={link.path}
            className={`flex items-center ${
              openDrawer ? "justify-end gap-3" : "justify-center relative"
            }   text-[18px] px-3  ${
              pathName == link.path && "text-white bg-darkOrange w-[100%]"
            }`}
          >
            {link.notification != null && (
              <span
                className={`flex  ${
                  pathName == link.path
                    ? "text-darkOrange bg-white"
                    : "text-white bg-darkOrange "
                }  justify-center items-center text-[16px]   w-[33px] h-[33px] rounded-full ${
                  openDrawer ? "" : "absolute top-0 right-0 w-[22px] h-[22px] "
                }`}
              >
                {link.notification}
              </span>
            )}
            <span
              className={`${openDrawer ? "opened" : "closed"} overflow-hidden ${
                pathName == link.path ? " text-whiteColor" : "text-darkGray"
              }`}
            >
              {link.link}
            </span>
            <span className={`${pathName == link.path && "fill"}`}>
              {link.icon}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
