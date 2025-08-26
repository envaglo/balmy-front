import { redirect } from "next/navigation";

export default function PaymentIframe({url}) {

  return (
    <div className="iframe-container relative h-[310px] w-full md:flex-1">
        <iframe
              className="mt-3 rounded w-full h-full"
              src={url}
              title="Embedded Content"
            ></iframe>
            <div
              className="text-center cursor-pointer underline"
              onClick={() => redirect("/cart")}
            >
              العوده
            </div>
      </div>
  )
}
