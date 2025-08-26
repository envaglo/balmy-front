"use client"
import CheckOut from "@/components/CheckOut/CheckOut";
import { Suspense } from "react";
const page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckOut />
    </Suspense>
  );
};

export default page;
