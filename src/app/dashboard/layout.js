import { getIsLogin } from "@/actions/Authentication";
import DashboardAside from "./dashboardComponent/dashboardAside/DashboardAside";
import { redirect } from "next/navigation";
export const metadata = {
  title: "Dashboard",
  description:
"شركات العطور - بالمي متجرك الأول للعطور الفاخرة والأصلية. اكتشف تشكيلة واسعة من العطور العالمية من ديور، شانيل، قوتشي، يف سان لوران وأكثر. أكثر من 20 سنة خبرة,عروض متجددة وشحن آمن لكل مكان في السعودية"};
export default async function DashboardLayout({ children }) {
  let token = await getIsLogin();
  if (!token) {
    redirect("/login");
  }
  return (
    <>
      <div className="w-[calc(100%_-_56px)] children"> {children}</div>
      <DashboardAside />
    </>
  );
}
