import "./SidebarMenu.css";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import SocilaLinks from "../../../components/utils/SocialLinks/SocialLinks";
import { redirect } from "next/navigation";
import { logOut } from "@/actions/Authentication";
import { MdOutlineNavigateNext } from "react-icons/md";
import { RiCloseLine } from "react-icons/ri";

const SidebarMenu = ({ categories, setShowSidebar, token }) => {
  // Show SubCategory
  let [showSubCategory, setShowSubCategory] = useState(false);
  let [filterdCategoryData, setfilterdCategoryData] = useState();
  const getSubCategoryData = (id) => {
    let filterdCategory = categories.categories.find(
      (filterdCategory) => filterdCategory.CategoryID === id
    );
    setfilterdCategoryData(filterdCategory);
  };
  const logOutFun = async () => {
    setShowSidebar(false);
    await logOut();
    window.location.href = "/login";
  };
  return (
    <div className="sidebar-menu">
      <div className="sidebar-category">
        <div className="top">
          <RiCloseLine
            className="text-xl cursor-pointer"
            onClick={() => setShowSidebar(false)}
          />
          <h5>القائمة</h5>
        </div>
        <div className="h-full flex flex-col justify-between">
          <ul className="category-links">
            {categories?.categories?.length > 0 &&
              categories?.categories?.map((category) => (
                <li key={category.CategoryID}>
                  <div className="single-category-link mb-1">
                    {category.subcategories.length > 0 ? (
                      <div
                        onClick={() => {
                          getSubCategoryData(category.CategoryID),
                            setShowSubCategory(true);
                        }}
                        className="listed-desc flex justify-between items-center"
                      >
                        <MdOutlineNavigateNext />
                        <h6>{category.arabic_name}</h6>
                      </div>
                    ) : (
                      <Link
                        href={`/products/${category.slug}`}
                        className="listed-desc"
                        style={{ textDecoration: "none", color: "unset" }}
                      >
                        <h6 onClick={() => setShowSidebar(false)}>
                          {category.arabic_name}
                        </h6>
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            {token ? (
              <li
                className="logout"
                onClick={() => logOutFun()}
              >
                <h6>تسجيل الخروج</h6>
              </li>
            ) : (
              <li className="login">
                <h6
                  onClick={() => {
                    setShowSidebar(false);
                    redirect("/login");
                  }}
                >
                  تسجيل الدخول
                </h6>
              </li>
            )}
          </ul>

          <div>
            <div className="social-links-container">
              <SocilaLinks
                className="text-blackColor"
                ulClassName="flex gap-2 justify-center"
                text={"تابعنا علي مواقع التواصل الإجتماعي"}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="sidebar-subcategory"
        style={{ left: `${showSubCategory === false ? "-100%" : "0"}` }}
      >
        {/* subCategories */}
        {filterdCategoryData && (
          <>
            <div className="top">
              <RiCloseLine
                className="text-xl cursor-pointer"
                onClick={() => setShowSubCategory(false)}
              />
              <h5>{filterdCategoryData.arabic_name}</h5>
            </div>

            <ul className="subcategory-links">
              <li
                onClick={() => {
                  setShowSidebar(false), setShowSubCategory(false);
                }}
              >
                <div className="single-subcategory-link">
                  <Link
                    href={`/products/${filterdCategoryData.slug}`}
                    className="listed-desc"
                    style={{ textDecoration: "none", color: "unset" }}
                  >
                    <h6>عرض الكل</h6>
                  </Link>
                </div>
              </li>
              {filterdCategoryData.subcategories &&
                filterdCategoryData.subcategories.map((subCategory) => (
                  <li
                    key={subCategory.SubcategoryID}
                    onClick={() => {
                      setShowSidebar(false), setShowSubCategory(false);
                    }}
                  >
                    <div className="single-subcategory-link">
                      <Link
                        href={`/products/${filterdCategoryData.slug}/${subCategory.slug}`}
                        className="listed-desc"
                        style={{ textDecoration: "none", color: "unset" }}
                      >
                        <h6>{subCategory.arabic_name}</h6>
                      </Link>
                    </div>
                  </li>
                ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};
export default SidebarMenu;
