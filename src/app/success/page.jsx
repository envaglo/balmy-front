"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import "./success.css";
import { useRouter } from "next/navigation";
import { Suspense } from "react";

const SuccessPage = () => {
  // const searchParams = useSearchParams();
  // const router = useRouter();
  // const id = searchParams.get("id");
  // const decodedData = useMemo(() => {
  //   if (!id) return null;
  //   try {
  //     const decodedString = atob(id);
  //     const params = new URLSearchParams(decodedString);
  //     return {
  //       transactionid: params.get("transactionid"),
  //       orderid: params.get("orderid"),
  //       currency: params.get("currency"),
  //       total: params.get("total"),
  //     };
  //   } catch (error) {
  //     return null;
  //   }
  // }, [id]);
  // useEffect(() => {
  //   if (!decodedData) {
  //     router.push("/not-found");
  //   } else {
  //     window.dataLayer = window.dataLayer || [];
  //     window.dataLayer.push({
  //       event: "transaction_success",
  //       transaction_id: decodedData.transactionid,
  //       order_id: decodedData.orderid,
  //       currency: decodedData.currency || "SAR",
  //       total: decodedData.total,
  //     });
  //   }
  // }, [decodedData, router]);
  // if (!decodedData) return <div className="p-10">Loading...</div>;

  return (
    // <div className="content mb-10 min-h-[85vh]">
    //   <div className="wrapper-1">
    //     <div className="wrapper-2">
    //       <div>
    //         <span>رقم العملية:</span>
    //         <span>{decodedData.transactionid}</span>
    //       </div>
    //       <div>
    //         <span>رقم الطلب:</span>
    //         <span>{decodedData.orderid}</span>
    //       </div>
    //       <div>
    //         <span>العملة:</span>
    //         <span>{decodedData.currency || "SAR"}</span>
    //       </div>
    //       <div>
    //         <span>الإجمالي:</span>
    //         <span>{decodedData.total}</span>
    //       </div>
    //       <h1>Thank you !</h1>
    //       <Link href="/" className="go-home mt-3">
    //         الرجوع إلى الصفحة الرئيسية
    //       </Link>
    //     </div>
    //   </div>
    // </div>
    <div
      className="bg-gray-100 h-screen flex justify-center items-center"
      dir="rtl"
      lang="ar"
    >
      <div className="bg-white p-4 md:mx-auto lg:min-w-[400px]">
        <svg
          viewBox="0 0 24 24"
          className="text-green-600 w-16 h-16 mx-auto my-6"
        >
          <path
            fill="currentColor"
            d="M12,0A12,12,0,1,0,24,12,12.014,12.014,0,0,0,12,0Zm6.927,8.2-6.845,9.289a1.011,1.011,0,0,1-1.43.188L5.764,13.769a1,1,0,1,1,1.25-1.562l4.076,3.261,6.227-8.451A1,1,0,1,1,18.927,8.2Z"
          ></path>
        </svg>
        <div className="text-center">
          <h3 className="md:text-2xl text-base text-gray-900 font-semibold text-center">
            تمت عملية الدفع!
          </h3>
          <p className="text-gray-600 my-2">
            شكرًا لإتمام عملية الدفع الآمنة عبر الإنترنت.
          </p>
          <p className="text-gray-600 my-2">سنقوم بشحن طلبك في أقرب وقت</p>

          <div className="py-10 text-center">
            <a
              href="/"
              className="px-12 bg-black text-white font-semibold rounded-md py-1"
            >
              العودة
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// 🔹 لف المكون داخل `Suspense` عند التصدير
const PageWrapper = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <SuccessPage />
  </Suspense>
);

export default PageWrapper;
