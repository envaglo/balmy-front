"use client";

import EmptyData from "../utils/EmptyData/EmptyData";
import { useEffect, useState } from "react";
import { getCatogoryAndSubCategoryProductsAndFilteraData } from "@/actions/categroyAndSubcategoryData";
import "./CategoryProductsContainer.css";
import { useInView } from "react-intersection-observer";
import CategoryProductsContainerLoader from "./CategoryProductsContainerAtoms/CategoryProductsContainerLoader/CategoryProductsContainerLoader";
import ProductCard from "../utils/ProductCard/ProductCard";

const CategoryProductsContainer = ({
  productsData,
  perPage,
  pageParams,
  pageSearchParams,
  showFilterMenu,
}) => {
  const [updatePerPage, setUpdatePerPage] = useState(perPage);
  const [updateProducsData, setUpdateProductsData] = useState(productsData);
  const { ref, inView } = useInView();
  const getData = async () => {
    let productsData = await getCatogoryAndSubCategoryProductsAndFilteraData(
      updatePerPage,
      pageParams,
      pageSearchParams
    );
    setUpdateProductsData(productsData);
    setUpdatePerPage(updatePerPage + 10);
  };
  useEffect(() => {
    getData();
  }, [productsData, inView]);

  return (
    <div
      className={`transition-all duration-500 ${
        showFilterMenu ? "md:w-[calc(100%_-_250px)]" : "w-full"
      }`}
    >
      {updateProducsData.length > 0 ? (
        <>
          <div
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xxl:grid-cols-5 xs:mx-2 xs:gap-2 sm:mx-4 sm:gap-4 lg:mx-4 lg:gap-4"
            dir="rtl"
          >
            {updateProducsData.products.map((product, index) => (
              <ProductCard key={index} index={index} product={product} />
            ))}
          </div>
          {productsData.length >= updatePerPage && (
            <CategoryProductsContainerLoader ref={ref} />
          )}
        </>
      ) : (
        <EmptyData
          text="لا توجد منتجات"
          style={{ height: "45vh", padding: "0px" }}
        />
      )}
    </div>
  );
};
export default CategoryProductsContainer;
