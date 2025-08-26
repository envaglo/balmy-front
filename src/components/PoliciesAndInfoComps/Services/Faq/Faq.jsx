import "./Faq.css";
import Link from "next/link";
import { FaPlus } from "react-icons/fa";
import { useState } from "react";
const Faq = () => {
  const [close, setClose] = useState({
    productsOrders: true,
    payments: true,
    shippingInfo: true,
    returnsRefunds: true,
    privacyAccount: true,
  });

  const toggleSection = (section) => {
    setClose((prevState) => ({
      ...prevState,
      [section]: !prevState[section],
    }));
  };

  return (
    <section className="faq-section">
      <div className={`faq-products-orders py-3`}>
        <h1
          className="header flex justify-between cursor-pointer"
          onClick={() => toggleSection("productsOrders")}
        >
          <FaPlus
            className={`text-xs transform ${
              close.productsOrders ? "rotate-0" : "rotate-45"
            }`}
          />
          <span className="font-medium text-sm md:text-md lg:text-lg">
            المنتجات والطلبات
          </span>
        </h1>
        <div
          className={`body ${
            close.productsOrders ? "close" : "open"
          } text-right  flex flex-col gap-4`}
        >
          <div>
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">
              كيف أجد هذا المنتج؟
            </h4>
            <p className="text-sm md:text-base my-1 lg:text-lg">
              يمكنك تحديد منتج معين عن طريق
            </p>
            <ol className="text-xs leading-6 lg:leading-7 lg:text-sm">
              <li>الضغط على أيقونة البحث وإدخال إسم المنتج أو وصفه.</li>
              <li>
                الضغط على الخيارات الموجودة في الجزء العلوي من الموقع وإختيار
                التصفية من هناك: هدايا جاهزة للإرتداء والإستمتاع، والمزيد
              </li>
              <li>
                الإتصال بفريقنا لخدمة العملاء للحصول على مزيد من المساعدة
                بإستخدام الرابط التالي{" "}
                <Link href="/services/contact-us">:تواصل معنا</Link>
              </li>
            </ol>
          </div>
          <div>
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">أين طلبي؟</h4>
            <div className="text-xs leading-6 lg:leading-7 lg:text-sm">
              <p>
                سيتم إرسال بريد إلكتروني للتأكيد، ستحتوي رسالة البريد الالكتروني
                على تفاصيل طلبك ورقمه بمجرد تقديم طلبك. يُرجى الإنتظار ما بين
                24-48 ساعة لإعطاء فرصة لفريقنا حتى يتم تحضير طلبك.
              </p>
              <p>
                يمكنك التحقق من حالة طلبك من خلال زيارة "طلباتي" على حساب متجر
                بالمي الخاص بك لعرض حالة طلبك/طلباتك ومعلومات التسليم.
              </p>
              <p>
                بمجرد أن يصبح طلبك جاهزاََ للشحن، سيتم إرسال بريد إلكتروني يحتوي
                على معلومات التتبع لطلبك.
              </p>
              <p>
                إذا لم تكن قد تلقيت رسالة البريد الإلكتروني الخاص بك، فيرجى
                التحقق أولاً من مجلد البريد غير الهام (Junk أو Spam) الخاص بك.
                إذا كنت لا تزال غير قادر على تحديد موقع رسالة البريد الإلكتروني
                المرسلة، فقد لا يكون طلبك جاهزاََ للشحن بعد.
              </p>
              <p>
                إذا لم تستلم طلبك خلال فترة التسليم المحددة، فيرجى الاتصال
                بفريقنا لخدمة العملاء بإستخدام الرابط التالي
                <Link href="/services/contact-us">:تواصل معنا</Link>
              </p>
            </div>
          </div>
          <div>
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">
              لماذا تم إلغاء طلبي؟
            </h4>
            <div className="text-xs leading-6 lg:leading-7 lg:text-sm">
              <p>
              خلال فترات الذروة، مثل فترات البيع الكثيف لدينا (مثل أوقات الأعياد
              أو المناسبات العامة)، قد يكون هناك توافر محدود للمخزون. قد يتم
              إلغاء جزء من طلبك أو الطلب بأكمله بسبب هذا.
            </p>
            <p>
              يمكن لأنظمة الأمان المصرفية وبروتوكولات التحقق من الإحتيال لدينا
              وإيقاف المعاملات لمجموعة متنوعة من الأسباب، من عدم مناسبة البطاقة
              لأي سبب إلى أمان إتصال الإنترنت.
            </p>
            <p>
              يرجى التأكد من أننا لا نخصم/نستلم أي مبالغ مادية حتى يتم شحن
              الطلب.
            </p>
            <p>
              في هذه الحالات، سيرسل فريق خدمة العملاء لدينا رسالة بريد إلكتروني
              لإعلامك بأي تغييرات قد تطرأ على طلبك.
            </p>
            </div>
          </div>
          <div>
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">
              هل يمكنني إلغاء أو تعديل تفاصيل طلبي؟
            </h4>
           <div className="text-xs leading-6 lg:leading-7 lg:text-sm">
           <p>
              بمجرد تقديم الطلب، يعمل فريقنا بسرعة لتجهيز طلبك وشحنه. لهذا
              السبب، لا يمكننا قبول الإلغاءات أو التغييرات في طلبك.
            </p>
            <p>
              يتضمن هذا التغييرات على المنتجات وتفاصيل الشحن. إذا غيرت رأيك،
              فيحق لك إرجاع طلبك. يمكن الإطلاع على تفاصيل الإرجاع الكاملة
              باستخدام الرابط التالي:{" "}
              <Link href="/services/returns-and-refunds">
                الإستبدال والإسترجاع
              </Link>
            </p>
           </div>
          </div>
          <div>
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">
              منتجي به مشكلة أو تلف، ماذا أفعل؟
            </h4>
            <div className="text-xs leading-6 lg:leading-7 lg:text-sm">
            <p>
              يمكنك الاتصال بفريقنا باستخدام الرابط التالي:{" "}
              <Link href="/services/contact-us">:تواصل معنا</Link>.
            </p>
            <p>يرجى التأكد من أن لديك المعلومات التالية لتسليمها:</p>
            </div>
            <ol className="text-xs leading-6 lg:leading-7 lg:text-sm">
              <li>صورة توضح المنتج بالكامل وصورة توضح المشكلة المحددة</li>
              <li>رمز أو كود المنتج</li>
              <li>
                إثبات الشراء للمنتج، إن وجد. بدلًا من ذلك، يمكنك توفير معلومات
                موقع وتاريخ الشراء إذا لم يكن إثبات شراء المنتج متاح. عنوانك
                الحالي ورقم هاتفك
              </li>
            </ol>
          </div>
        </div>
      </div>

      <div className={`faq-payments py-3`}>
        <h1
          className="header flex justify-between cursor-pointer"
          onClick={() => toggleSection("payments")}
        >
          <FaPlus
            className={`text-xs transform ${
              close.payments ? "rotate-0" : "rotate-45"
            }`}
          />
          <span className="font-medium text-sm md:text-md lg:text-lg">
            المدفوعات
          </span>
        </h1>
        <div
          className={`body ${
            close.payments ? "close" : "open"
          } text-right  flex flex-col gap-4`}
        >
          <div>
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">
              ما هي وسائل الدفع التي نوفرها لك؟
            </h4>
         <div className="text-xs leading-6 lg:leading-7 lg:text-sm">
         <p>الدفع عن طريق البطاقات الإتمانية Visa و Mastercard.</p>
            <p>الدفع عن طريق بطاقات مدى الإتمانية وخدمة Apple Pay.</p>
            <p>الدفع بالتقسيط عن طريق خدمة تابي.</p>
         </div>
          </div>
          <div>
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">
              كيف يمكنني الدفع مقابل طلبي؟
            </h4>
           <div className="text-xs leading-6 lg:leading-7 lg:text-sm">
           <p>
              سيتم إرسال بريد إلكتروني للتأكيد، ستحتوي رسالة البريد الالكتروني
              على تفاصيل طلبك ورقمه بمجرد تقديم طلبك. يُرجى الإنتظار ما بين
              24-48 ساعة لإعطاء فرصة لفريقنا حتى يتم تحضير طلبك.
            </p>
            <p>
              يمكنك التحقق من حالة طلبك من خلال زيارة "طلباتي" على حساب متجر
              بالمي الخاص بك لعرض حالة طلبك/طلباتك ومعلومات التسليم.
            </p>
            <p>
              بمجرد أن يصبح طلبك جاهزاََ للشحن، سيتم إرسال بريد إلكتروني يحتوي
              على معلومات التتبع لطلبك.
            </p>
            <p>
              إذا لم تكن قد تلقيت رسالة البريد الإلكتروني الخاص بك، فيرجى التحقق
              أولاً من مجلد البريد غير الهام (Junk أو Spam) الخاص بك. إذا كنت لا
              تزال غير قادر على تحديد موقع رسالة البريد الإلكتروني المرسلة، فقد
              لا يكون طلبك جاهزاََ للشحن بعد.
            </p>
            <p>
              إذا لم تستلم طلبك خلال فترة التسليم المحددة، فيرجى الاتصال بفريقنا
              لخدمة العملاء بإستخدام الرابط التالي{" "}
              <Link href="/services/contact-us">:تواصل معنا</Link>
            </p>
           </div>
          </div>
          <div>
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">
              كيف يمكنني إصلاح خطأ (الدفع، الفني، إتمام الدفع) عند محاولة تقديم
              طلب؟
            </h4>
           <div className="text-xs leading-6 lg:leading-7 lg:text-sm">
           <p>
              إذا كنت تواجه صعوبات في تقديم طلب عبر الإنترنت، فإننا نوصي
              بالاتصال بالمصرف الذي تتعامل معه مباشرةً للتحقق مما إذا كان ذلك
              بسبب مشكلة في طريقة الدفع التي اخترتها.
            </p>
            <p>
              إذا تحقق وسيط الدفع الخاص بك من أن هذه ليست المشكلة، فالرجاء
              محاولة إجراء واحد أو أكثر من الخطوات التالية:
            </p>
            <ul>
              <li>استخدم طريقة دفع بديلة.</li>
              <li>
                احذف ملفات المتصفح المؤقتة المخزنة (Cache) وملفات تعريف الارتباط
                (Cookies)، ثم قم بتحديث الصفحة.
              </li>
              <li>
                كرر عملية الشراء بالكامل باستخدام متصفح مختلف من بين المتصفحات:
                Google أو Chrome أو Mozilla Firefox، أو Safari، وإذا أمكن، من
                جهاز كمبيوتر محمول أو كمبيوتر مكتبي مختلف.
              </li>
            </ul>
            <p>
              قد تكون الأسباب الأخرى للمشكلة مرتبطة بإدخال تفاصيل العنوان. يرجى
              التأكد من أنك تستخدم الأحرف اللغوية الهجائية فقط. لا تستخدم الرموز
              أو علامات الترقيم في العنوان.
            </p>
           </div>
          </div>
        </div>
      </div>

      <div className={`faq-shipping-info py-3`}>
        <h1
          className="header flex justify-between cursor-pointer"
          onClick={() => toggleSection("shippingInfo")}
        >
          <FaPlus
            className={`text-xs transform ${
              close.shippingInfo ? "rotate-0" : "rotate-45"
            }`}
          />
          <span className="font-medium text-sm md:text-md lg:text-lg">
            معلومات الشحن
          </span>
        </h1>
        <div
          className={`body ${
            close.shippingInfo ? "close" : "open"
          } text-right flex flex-col gap-4`}
        >
          <div>
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">
              ما هي خيارات التسليم والمواعيد المتاحة؟
            </h4>
         <div className="text-xs leading-6 lg:leading-7 lg:text-sm">
         <p>
              سنقوم بشحن المنتج/المنتجات في طلبك عبر Aramex إلى عنوان التسليم
              داخل جميع المدن في المملكة العربية السعودية. سيطلب شريك الشحن
              الخاص بنا توقيعاََ من جانبك (أو من شخص بالغ مفوض من قبلك) عند
              إستلام المنتجات. يرجى ملاحظة أننا لن نقوم بتسليم المنتجات إلى
              صناديق بريد الطرف الثالث. سنقوم بالتوصيل فقط أثناء أيام / ساعات
              العمل وليس في عطلات نهاية الأسبوع أو العطلات الرسمية.
            </p>
            <p>
              سيجري شريك الشحن محاولتين (2) للتسليم لتسليم الشحنة والحصول على
              توقيعك. التكرار هو محاولتان (2) متتاليتان واحدة كل يوم. بعد
              المحاولة الثالثة، سيتم إعادة الشحنة إلى متجر بالمي بالرياض.
            </p>
            <p>
              يمكنك التحقق من تقدم طلبك من خلال الرابط الموجود في لوحة التحكم
              الخاصة بحسابك الشخصي أو عبر التواصل معنا.
            </p>
         </div>
          </div>
        </div>
      </div>

      <div className={`faq-returns-refunds py-3`}>
        <h1
          className="header flex justify-between cursor-pointer"
          onClick={() => toggleSection("returnsRefunds")}
        >
          <FaPlus
            className={`text-xs transform ${
              close.returnsRefunds ? "rotate-0" : "rotate-45"
            }`}
          />
          <span className="font-medium text-sm md:text-md lg:text-lg">
            العوائد والمرتجعات
          </span>
        </h1>
        <div
          className={`body ${
            close.returnsRefunds ? "close" : "open"
          } text-right  flex flex-col gap-4`}
        >
          <div className="mt-3">
            <p className="text-xs leading-6 lg:leading-7 lg:text-sm">
              في غضون 14 يومًا – يرجى التحقق من سياسة الإرجاع لدينا من خلال هذا{" "}
              <Link href="/services/returns-and-refunds">
                الإستبدال والإسترجاع
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className={`faq-privacy-account py-3`}>
        <h1
          className="header flex justify-between cursor-pointer"
          onClick={() => toggleSection("privacyAccount")}
        >
          <FaPlus
            className={`text-xs transform ${
              close.privacyAccount ? "rotate-0" : "rotate-45"
            }`}
          />
          <span className="font-medium text-sm md:text-md lg:text-lg">
            الحساب والخصوصية
          </span>
        </h1>
        <div
          className={`body ${
            close.privacyAccount ? "close" : "open"
          } text-right flex flex-col gap-4`}
        >
          <div className="mt-3">
            <h4 className="mt-3 text-sm md:text-base lg:text-lg">
              كيف أقوم بإنشاء حساب؟
            </h4>
            <p className="text-xs leading-6 lg:leading-7 lg:text-sm">
              لإنشاء حساب بمتجر بالمي يرجى الضغط على الرابط التالي:{" "}
              <Link href="/register">إنشاء حساب</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
