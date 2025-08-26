import { getPoints } from "@/actions/dashboard/LoyalltyPoints"
import LoyaltyPoints from "../dashboardComponent/loyaltyPoints/LoyaltyPoints"
export const metadata = {
  title: "Loyalty Points",
  description:
"شركات العطور - بالمي متجرك الأول للعطور الفاخرة والأصلية. اكتشف تشكيلة واسعة من العطور العالمية من ديور، شانيل، قوتشي، يف سان لوران وأكثر. أكثر من 20 سنة خبرة,عروض متجددة وشحن آمن لكل مكان في السعودية"};
const page =async () => {
    let userPointData=await getPoints()
  return (
    <LoyaltyPoints userPointData={userPointData}/>
  )
}
export default page