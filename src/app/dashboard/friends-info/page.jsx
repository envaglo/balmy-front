import { getAllFriends } from "@/actions/dashboard/FriendsInfo";
import FriendInfoComp from "../dashboardComponent/FriendsInfoComp/FriendInfoComp";
import { getSaudiCities } from "@/actions/dashboard/userInfo";
export const metadata = {
  title: "Friends Information",
  description:
"شركات العطور - بالمي متجرك الأول للعطور الفاخرة والأصلية. اكتشف تشكيلة واسعة من العطور العالمية من ديور، شانيل، قوتشي، يف سان لوران وأكثر. أكثر من 20 سنة خبرة,عروض متجددة وشحن آمن لكل مكان في السعودية"};
const page =async () => {
  let friendsData = await getAllFriends();
  let cities = await getSaudiCities();
  return (
    <FriendInfoComp friendsData={friendsData} cities={cities}/>
  )
}
export default page