"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense } from "react";

const FailedPage = () => {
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
    <div
      className="bg-gray-100 h-screen flex justify-center items-center"
      dir="rtl"
      lang="ar"
    >
      <div className="bg-white p-4 md:mx-auto lg:min-w-[400px]">
        <svg
          viewBox="0 0 24 24"
          className="text-red-600 w-16 h-16 mx-auto my-6"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M12 2a10 10 0 100 20 10 10 0 000-20zm-2.828 6.172a1 1 0 011.414 0L12 9.586l1.414-1.414a1 1 0 111.414 1.414L13.414 11l1.414 1.414a1 1 0 01-1.414 1.414L12 12.414l-1.414 1.414a1 1 0 01-1.414-1.414L10.586 11 9.172 9.586a1 1 0 010-1.414z"
          />
        </svg>

        <div className="text-center">
          <h3 className="md:text-2xl text-base text-gray-900 font-semibold text-center">
            فشلت عملية الدفع!
          </h3>
          <p className="text-gray-600 my-2">
            حدث خطأ أثناء معالجة الدفع، ولم تكتمل العملية.
          </p>
          <p className="text-gray-600">
            يُرجى المحاولة مرة أخرى أو اختيار طريقة دفع أخرى.
          </p>

          <div className="py-10 flex items-center justify-center gap-3">
            <a
              href="/checkout"
              className="px-6 bg-black text-white font-semibold rounded-md py-2"
            >
              إعادة المحاولة
            </a>
            <a
              href="/"
              className="px-6 border border-gray-300 text-gray-700 font-semibold rounded-md py-2 hover:bg-gray-50"
            >
              العودة للرئيسية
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
    <FailedPage />
  </Suspense>
);

export default PageWrapper;
 