import { getSaudiCities, getUserInfo } from "@/actions/dashboard/userInfo";
import UserInfoComp from "../dashboardComponent/UserInfoComp/UserInfoComp";
export const metadata = {
  title: "Personal Infomation",
  description:
"شركات العطور - بالمي متجرك الأول للعطور الفاخرة والأصلية. اكتشف تشكيلة واسعة من العطور العالمية من ديور، شانيل، قوتشي، يف سان لوران وأكثر. أكثر من 20 سنة خبرة,عروض متجددة وشحن آمن لكل مكان في السعودية"};
const page = async () => {
  let userInfo = await getUserInfo();
  let citiesData = await getSaudiCities();
  return <UserInfoComp userInfo={userInfo} citiesData={citiesData} />;
};
export default page;