import { Cairo } from "next/font/google";
<script src="https://cdn.moyasar.com/mpf/1.14.0/moyasar.js"></script>;
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../public/icomoon/style.css";
import Footer from "@/components/utils/Footer/Footer";
import FixedFooter from "@/components/utils/FixedFooter/FixedFooter";
import { MainContextProvider } from "@/Context/MainContext";
import ProductDetailsMenu from "@/components/utils/ProductDetailsMenu/ProductDetailsMenu";
import SearchComp from "@/components/SearchComp/SearchComp";
import WhatsApp from "@/components/whatsApp/WhatsApp";
import Header from "@/components/Header/Header";
import CategoriesAside from "@/components/Header/HeaderSubSections/CategoriesAside/CategoriesAside";
export const metadata = {
  title: "balmy | بالمي",
  description:
    "شركات العطور -بالمي  متجرك الأول للعطور الفاخرة والأصلية. اكتشف تشكيلة واسعة من العطور العالمية من ديور، شانيل، قوتشي، يف سان لوران وأكثر. أكثر من 20 سنة خبرة,عروض متجددة وشحن آمن لكل مكان في السعودية",
};

const cairo = Cairo({
  subsets: ["arabic"],
  display: "swap",
});
export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <body>
        <div className={`${cairo.className} max-w-[1920px] m-auto`}>
          <h1 className="hidden">balmy | بالمي</h1>
          <MainContextProvider>
            <Header />
            <SearchComp />
            {/* Categories side bar Component */}
            <CategoriesAside />
            {children}
            <WhatsApp />
            {/* <ProductDetailsMenu /> */}
            <Footer />
            <FixedFooter />
          </MainContextProvider>
        </div>
      </body>
    </html>
  );
}
