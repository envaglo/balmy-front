"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, useMemo } from "react";
import { Buffer } from "buffer";
import { redirect } from "next/navigation";
import OrderSummrize from "./CheckOutAtoms/OrderSummrize/OrderSummrize";
import PaymentIframe from "./CheckOutAtoms/paymentIframe/PaymentIframe";
export default function CheckOut() {
  const [finalData, setFinalData] = useState(null);
  const searchParams = useSearchParams();
  const data = searchParams.get("q");
  const decodedData = useMemo(() => {
    if (!data) return null;
    try {
      return JSON.parse(Buffer.from(data, "base64").toString("utf-8"));
    } catch (error) {
      console.error("Error decoding data:", error);
      return null;
    }
  }, [data]);
  console.log(decodedData);
  useEffect(() => {
    if (!decodedData) return;
    if (
      decodedData.method === "tabby" ||
      decodedData.method === "apple" ||
      decodedData.method == "moyasar"
    ) {
      if (decodedData?.data) {
        redirect("/success");
      } else {
        redirect("/failed");
      }
      return;
    } else {
      setFinalData(decodedData);
      console.log(decodedData);
    }
  }, [decodedData]);
  return (
    <div className="flex justify-center items-center flex-col-reverse md:flex-row gap-3 py-5 flex-wrap px-3 max-w-[1000px] m-auto min-h-[85vh]">
      <OrderSummrize data={finalData} />
      <PaymentIframe url={finalData?.url} />
    </div>
  );
}
