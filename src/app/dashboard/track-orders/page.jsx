import { getUserOrders } from "@/actions/dashboard/UserOrders";
import TrackOrders from "../dashboardComponent/trackOrders/TrackOrders";
export const metadata = {
  title: "Track Orders",
  description:
"شركات العطور - بالمي متجرك الأول للعطور الفاخرة والأصلية. اكتشف تشكيلة واسعة من العطور العالمية من ديور، شانيل، قوتشي، يف سان لوران وأكثر. أكثر من 20 سنة خبرة,عروض متجددة وشحن آمن لكل مكان في السعودية"};
const page = async () => {
  let userOrders = await getUserOrders();
  return <TrackOrders userOrders={userOrders}/>
};
export default page;
