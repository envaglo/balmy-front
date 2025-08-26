"use client";
import { IoIosStar } from "react-icons/io";
import { AiOutlineUser } from "react-icons/ai";
import Link from "next/link";
import { useState } from "react";
import Star from "../stars/Stars";
import SingleProductReviews from "@/components/SingleProductDetails/3-SingleProductReviews/SingleProductReviews";
export default function ProductDetailsTabs({
  product,
  productReviews,
  isLoggedIn,
}) {
  let [showReview, setShowReview] = useState(false);
  let tabs = [
    {
      text: "الوصف",
    },
    {
      text: "تقييم العملاء",
    },
    {
      text: "الأسعار و سياسة الدفع",
    },
    {
      text: "سياسات الإستبدال و الإسترجاع",
    },
  ];
  let evaluation = [
    {
      starNumber: 5,
      icon: <IoIosStar />,
      rate: 30,
      quantity: 50,
    },
    {
      starNumber: 5,
      icon: <IoIosStar />,
      rate: 30,
      quantity: 50,
    },
    {
      starNumber: 5,
      icon: <IoIosStar />,
      rate: 30,
      quantity: 50,
    },
    {
      starNumber: 5,
      icon: <IoIosStar />,
      rate: 30,
      quantity: 50,
    },
    {
      starNumber: 5,
      icon: <IoIosStar />,
      rate: 30,
      quantity: 50,
    },
  ];
  let [tabIndex, setTabIndex] = useState(0);

  return (
    <div className="lg:w-[80%] m-auto relative p-5">
      <div className="overflow-x-auto">
        <ul className="flex md:justify-center items-center gap-10 p-3 ">
          {tabs.map((tab, index) => (
            <li
              key={index}
              className={`relative p-3 font-[500] cursor-pointer text-nowrap text-center inline-block ${
                index === tabIndex ? "tab-active" : "tab-inactive"
              }`}
              onClick={() => {
                setTabIndex(index);
              }}
            >
              {tab.text}
            </li>
          ))}
        </ul>
      </div>
      {/************************************************************************* * description **************************************************************/}
      <div
        className={`flex justify-between gap-5 border-[1px] border-solid rounded-lg p-5 lg:p-10 my-5 flex-col md:flex-rows ${
          tabIndex == 0
            ? "relative top-0 z-10 transition-all duration-500 "
            : "absolute top-full opacity-0 -z-[1]"
        }`}
      >
        <div className="flex flex-col gap-2 flex-1">
          <h3 className="font-[500]">{product?.Name}</h3>
          <p>{product?.descriptions?.productDescription}</p>
          <p>{product?.descriptions?.additionalInfo}</p>
        </div>
        {/* <div className="flex-1 flex flex-col gap-">
          <h3>COMPOSITION, ORIGIN AND CARE GUIDELINES</h3>
          <ul className="flex flex-col gap-2">
            <li>
              Composition: 55% polyester, 30% acrylic, 13% polyamide, 2%
              elastane
            </li>
            <li>Designed in Barcelona</li>
            <li>Origin</li>
            <li>
              <span>Manufacture:</span> <span> USA</span>
            </li>
          </ul>
        </div> */}
      </div>
      {/************************************************************************* * Customer Reviews **************************************************************/}

      <div
        className={`flex justify-between gap-5 border-[1px] border-solid rounded-lg p-5 lg:p-10 my-5 flex-col  ${
          tabIndex == 1
            ? "relative top-0 z-10 transition-all duration-500 "
            : "absolute top-full opacity-0 -z-[1]"
        } `}
      >
        {/* <div className="flex flex-col gap-3">
          <div className="rows flex  gap-10 flex-wrap">
            <div className="flex flex-col gap-3">
              <h1 className="text-6xl">4.9</h1>
              <div className="flex gap-1 items-center">
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
              </div>
              <p>
                (<span>168</span> <span>Ratings</span> ){" "}
              </p>
            </div>
            <div className="flex-1">
              {evaluation.map((evaluate, index) => (
                <div className="flex items-center gap-2" key={index}>
                  <span>{evaluate.starNumber}</span> {evaluate.icon}{" "}
                  <div className="bg-gray-100 w-[130px] md:w-[200px] h-[8px]">
                    <div
                      className="bg-black  h-full"
                      style={{ width: `${evaluate.rate}px` }}
                    />
                  </div>{" "}
                  <span>{evaluate.quantity}</span>
                </div>
              ))}
            </div>
            <div>
              <button
                className="hover:bg-black hover:text-white px-4 py-3 rounded-md border-[1px] border-solid border-black "
                onClick={() => {
                  setShowReview(!showReview);
                }}
              >
                WRITE A REVIEW
              </button>
            </div>
          </div>
          <form
            action=""
            className={`flex flex-col gap-3 ${showReview ? "block" : "hidden"}`}
          >
            <div className="flex items-center gap-2">
              <p className="text-2xl ">Write a review:</p>
              <Star edit={true} />
            </div>
            <label htmlFor="">Review Title</label>
            <input
              type="text"
              placeholder="Give your review a title"
              className="p-2 flex border-gray-200 border-solid border-[2px] rounded-md"
            />
            <label htmlFor="">Review</label>
            <input
              type="text"
              placeholder="Write your comment here"
              className="p-2 flex border-gray-200 border-solid border-[2px] rounded-md"
            />
            <div className="flex justify-between flex-wrap gap-2">
              <input
                type="text"
                placeholder="You Name (Public)"
                className="p-2 flex border-gray-200 border-solid border-[2px] rounded-md flex-1"
              />

              <input
                type="text"
                placeholder="Your email (private)"
                className="p-2 flex border-gray-200 border-solid border-[2px] rounded-md flex-1"
              />
            </div>
            <div className="flex gap-2 items-center">
              <input type="checkbox" />
              <p>
                Save my name, email, and website in this browsser for the next
                time I comment.
              </p>
            </div>
            <button className="px-5 py-2 rounded-lg bg-black text-white w-fit">
              Submit Reviews
            </button>
          </form>
        </div>
        <div className="rows flex justify-between items-center flex-wrap">
          <h2 className="text-base md:text-xl font-[500]">
            <span>03 </span>
            <span>Comments</span>
          </h2>
          <form action="" className="flex gap-2 items-center">
            <p>Sort by:</p>
            <select
              name=""
              id=""
              className="border-solid border-gray-100 rounded border-[2px] px-4 cursor-pointer"
            >
              <option value="">Most Recent</option>
              <option value="">Oldest</option>
              <option value="">Most Popular</option>
            </select>
          </form>
        </div>
        <div className="rows">
          <div className="flex gap-3 items-center flex-wrap">
            <div className="bg-gray-100 p-5 rounded-full">
              <AiOutlineUser className="text-3xl" />
            </div>
            <div className="flex flex-col gap-1">
              <Link href="#" className="text-lg font-[500]">
                Superb quality apparel that exceeds expectations
              </Link>
              <p className="text-gray-400">1 days ago -</p>
            </div>
          </div>
          <div>
            <p className="leading-6 my-5">
              Great theme - we were looking for a theme with lots of built in
              features and flexibility and this was perfect. We expected to need
              to employ a developer to add a few finishing touches. But we
              actually managed to do everything ourselves. We did have one small
              query and the support given was swift and helpful.
            </p>
            <div className="replies p-4 ml-2 lg:ml-20 border-l-[3px] border-l-solid border-l-gray-100">
              <div className="flex gap-3 items-center flex-wrap">
                <div className="bg-gray-100 p-5 rounded-full">
                  <AiOutlineUser className="text-3xl" />
                </div>
                <div className="flex flex-col gap-1">
                  <Link href="#" className="text-lg font-[500]">
                    Superb quality apparel that exceeds expectations
                  </Link>
                  <p className="text-gray-400">1 days ago -</p>
                </div>
              </div>
              <div>
                <p className="leading-6 my-5">
                  Great theme - we were looking for a theme with lots of built
                  in features and flexibility and this was perfect. We expected
                  to need to employ a developer to add a few finishing touches.
                  But we actually managed to do everything ourselves. We did
                  have one small query and the support given was swift and
                  helpful.
                </p>
              </div>
            </div>
          </div>
        </div> */}
        <SingleProductReviews
          productReviews={productReviews}
          productID={product?.ProductID}
          isLoggedIn={isLoggedIn}
        />
      </div>

      {/************************************************************************* * Shipping & Returns **************************************************************/}
      <div
        className={`flex justify-between text-right gap-5 border-[1px] border-solid rounded-lg p-5 lg:p-10 my-5 flex-col md:flex-rows ${
          tabIndex == 2
            ? "relative top-0 z-10 transition-all duration-500 "
            : "absolute top-full opacity-0 -z-[1]"
        }`}
      >
        <div>
          <p className="text-black font-bold text-lg mb-2">طرق الدفع</p>
          <div className="flex flex-col gap-2">
            <p>الدفع عند الاستلام داخل السعودية</p>
            <p>
              البطاقة الائتمانية (
              <span className="font-semibold">فيزا - مدى - ماستركارد</span>)
            </p>
            <p>تمارا</p>
            <p>تابي</p>
          </div>
        </div>

        <div className="mt-3 border-t pt-4">
          <p className="text-black font-bold text-lg mb-2">الأسعار</p>
          <p>
            تشمل الأسعار{" "}
            <span className="font-semibold">ضريبة القيمة المضافة</span> المطبقة
            في يوم الطلب، وأي تغيير في نسبة الضريبة سوف ينعكس تلقائياً على سعر
            المنتجات التي تطرحها{" "}
            <span className="font-semibold">شركات العطور</span> للبيع على
            موقعها.
          </p>
        </div>

        <div className="mt-3border-t pt-4">
          <p className="text-black font-bold text-lg mb-2">
            ضريبة القيمة المضافة
          </p>
          <p>
            الأسعار تشمل ضريبة القيمة المضافة المطبقة في يوم طلبك، وأي تغيير في
            نسبة الضريبة سينعكس تلقائياً في السعر.
          </p>
        </div>

        <div className="mt-3">
          <p className="text-black font-bold">رقم الضريبةرقم الضريبة</p>
          <p className="text-red-600 font-semibold my-3">310233337700003</p>
        </div>

        <div className="mt-3 border-t pt-4 space-y-2">
          <p className="text-black font-bold text-lg mb-2">
            ملاحظات هامة حول الدفع
          </p>
          <p>
            جميع أشكال الدفع عن طريق بطاقات الائتمان تخضع لعمليات تحقق وتفويض من
            جهة إصدار البطاقة. إذا تم رفض التفويض، سيتم{" "}
            <span className="font-semibold text-red-600">إلغاء الطلب</span> وقد
            يتم التواصل معك لاختيار طريقة دفع بديلة.
          </p>
          <p>
            يجب أن تطابق بيانات البطاقة مع بيانات صاحبها تمامًا كما هي مسجلة لدى
            الجهة المُصدرة. يتم خصم المبلغ من حسابك عند انتهاء{" "}
            <span className="font-semibold">شركات العطور</span> من إرسال طلبك.
          </p>
          <p>
            باستخدامك للبطاقة، فإنك تؤكد أنها بطاقتك أو أنك مفوض باستخدامها من
            صاحبها.
          </p>
        </div>

        <div className="mt-3 border-t pt-4">
          <p className="text-black font-bold">خصوصية بيانات البطاقات</p>
          <p className="my-3">
            لن يتم <span className="text-red-600 font-semibold">تخزين</span> أو{" "}
            <span className="text-red-600 font-semibold">بيع</span> أو{" "}
            <span className="text-red-600 font-semibold">عرض</span> أو{" "}
            <span className="text-red-600 font-semibold">تأجير</span> أي بيانات
            لبطاقات الائتمان لأي طرف ثالث، باستثناء مقدم خدمة بوابة الدفع
            الإلكترونية المتعاقد معه.
          </p>
        </div>
      </div>
      {/************************************************************************* * Return Policies **************************************************************/}
      <div
        className={`flex justify-between gap-5 text-right border-[1px] border-solid rounded-lg p-5 lg:p-10 my-5 flex-col md:flex-rows ${
          tabIndex == 3
            ? "relative top-0 z-10 transition-all duration-500 "
            : "absolute top-full opacity-0 -z-[1]"
        }`}
      >
        <p>١- الاسترجاع خلال ٢٤ ساعة من الشراء</p>
        <p>
          ٢- الاستبدال خلال ٣ أيام على أن يكون الصنف بنفس حالته عند الشراء
          بالغلاف الأصلي
        </p>
        <p>٣- عيوب التصنيع</p>
        <p>٤- إحضار نسخة الفاتورة الأصلية</p>
        <p>
          ٥- مبيعات{" "}
          <span className="font-bold text-[#e43131]">(تابي - تمارا)</span>{" "}
          تستبدل بنفس القيمة أو أعلى خلال ٣ أيام من الشراء
        </p>
        <p>٦- المردودات تُحوّل للحساب البنكي للعملاء خلال ٣ أيام عمل</p>

        <div className="mt-6 border-t pt-4">
          <p className="text-black font-semibold">
            وحرصاً منا على تحقيق رضاكم:
          </p>
          <p>
            سيتم استرجاع المنتجات التالفة، ولا يتم استرجاع المنتجات المستخدمة أو
            التي تم فتحها.
          </p>
        </div>

        <div className="mt-6 border-t pt-4 space-y-2">
          <p className="font-bold text-[#e43131]">س: هل هناك رسوم للاسترجاع؟</p>
          <p>
            ج: عند استرجاع منتج سليم غير تالف أي بحالته الأصلية فإن الرسوم
            يتحملها العميل وقيمتها
            <span className="font-semibold text-black"> ١٩ ريال</span> ويتم
            خصمها من قيمة المُنتج المسترجع. أما عند استرجاع المنتج التالف فإن{" "}
            <span className="font-semibold">شركات العطور</span> تتحمل كامل
            الرسوم.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[#e43131]">
            س: كيف يمكنني استرجاع المنتج التالف؟
          </p>
          <p>
            ج: سيسعد فريقنا في خدمة العملاء بخدمتكم من خلال إرسال تذكرة على
            الطلب أو عبر خدمة العملاء المتوفرة في موقع
            <span className="font-semibold"> شركات العطور </span> أو من خلال
            الرقم
            <span className="font-semibold"> 8003030030 </span>، بشرط أن يكون
            المنتج المسترجع بحالته الأصلية وبغلافه الأصلي ولم يتم استخدامه أو
            فتحه أو تغيير ملامح التغليف الخاصة بالمنتج.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[#e43131]">
            مبيعات الأقساط (تابي – تمارا – امكان)
          </p>
          <p>تُستبدل فقط بنفس القيمة أو أعلى إذا توافقت المتطلبات أعلاه.</p>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[#e43131]">
            س: كم هي المدة المسموحة لاسترجاع المنتج التالف؟
          </p>
          <p>
            ج: يمكنكم استرجاع المنتج التالف خلال{" "}
            <span className="font-semibold text-black">٧ أيام</span> من عملية
            الشراء.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[#e43131]">
            س: كم تستغرق عملية الاسترجاع للمنتج التالف؟
          </p>
          <p>
            ج: قد تستغرق مدة عملية الاسترجاع{" "}
            <span className="font-semibold text-black">١٠ أيام عمل</span>.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[#e43131]">
            س: كيف يمكنني استرداد المبلغ؟
          </p>
          <p>
            ج: يتم استرداد المبلغ بعد وصول المنتج التالف والتأكد من حالته، ويتم
            تحويل المبلغ حسب طريقة الدفع
            <span className="font-semibold text-black">
              {" "}
              (خلال ٣ إلى ٧ أيام عمل)
            </span>
            .
          </p>
        </div>

        <p className="mt-4 text-[#e43131] font-bold">
          في شركات العطور رضاكم هو هدفنا
        </p>
      </div>
    </div>
  );
}
