import HomeProductsSlider from "@/components/HomeComps/3-HomeProductsSlider/HomeProductsSlider";
import HeroSection from "@/components/heroSection/HeroSection";
import Categories from "@/components/Categories/Categories";
import { getCatogoryAndSubCategoryProductsAndFilteraData } from "@/actions/categroyAndSubcategoryData";
export default async function Home() {
  const productsData = await getCatogoryAndSubCategoryProductsAndFilteraData(
    10
  );
  return (
    <>
      <HeroSection />
      <Categories />
      <HomeProductsSlider
        productsData={productsData?.products}
      />
    </>
  );
}
