import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from "next/link";
import { Buffer } from "buffer";
import CheckoutButton from "./CheckoutButton";
import SafeImage from "./SafeImage";
import "./order-confirmation.css";

// Server component to handle order confirmation
const OrderConfirmationPage = async ({ searchParams }) => {
  // Get the query parameter on the server side - await in Next.js 15
  const params = await searchParams;
  const data = params?.q;
  
  if (!data) {
    redirect('/not-found');
  }
  
  // Decode the data on the server side
  let decodedData;
  try {
    decodedData = JSON.parse(Buffer.from(data, "base64").toString("utf-8"));
  } catch (error) {
    console.error("Error decoding data:", error);
    redirect('/not-found');
  }
  
  if (!decodedData || !decodedData.data) {
    redirect('/not-found');
  }
  
  // Get the authentication token directly from cookies on the server
  const cookieStore = await cookies();
  const token = cookieStore.get('frada-token')?.value;
  
  console.log('Server-side token check:', token ? 'Token found' : 'No token');
  
  if (!token) {
    console.log('No authentication token found, redirecting to login');
    redirect('/login');
  }

  // Set the API URL for the client component
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://www.fradaksa.net/back/Laravel/public';

  // Extract data from the payload structure
  const orderData = decodedData.data;
  const paymentMethod = decodedData.method;
  
  // Validate required data
  if (!orderData || !paymentMethod) {
    console.error('Missing required order data:', { orderData, paymentMethod });
    redirect('/not-found');
  }



  return (
    <div className="content mb-10 min-h-[85vh]">
      <div className="wrapper-1">
        <div className="wrapper-2">
          <h1 className="text-2xl font-bold text-center mb-6">تأكيد الطلب</h1>
          
          {/* Order Summary */}
          <div className="order-summary bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-semibold mb-4 text-right">ملخص الطلب</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-right">
              <div className="flex justify-between items-center">
                <span>{orderData?.itemsNumber || 0} منتج</span>
                <span className="font-medium"> : إجمالي المنتجات</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1">
                  <i className="icon-rial text-sm"></i>
                  {orderData?.Subtotal || 0}
                </span>
                <span className="font-medium"> : سعر المنتجات</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1">
                  <i className="icon-rial text-sm"></i>
                  {orderData?.ShippingFees || 0}
                </span>
                <span className="font-medium"> : مصاريف الشحن</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1">
                  <i className="icon-rial text-sm"></i>
                  {orderData?.TotalAmount || 0}
                </span>
                <span className="font-medium"> : الإجمالي الكلي </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span>{orderData?.ShippingAddress || ""}</span>
                <span className="font-medium"> : عنوان الشحن</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span>{orderData?.customerName || ""}</span>
                <span className="font-medium"> : اسم العميل</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span>{orderData?.phoneNumber || ""}</span>
                <span className="font-medium"> : رقم الهاتف</span>
              </div>
            </div>
          </div>

          {/* Cart Items */}
          {orderData?.cartItems && orderData.cartItems.length > 0 && (
            <div className="cart-items bg-white p-6 rounded-lg shadow-md mb-6 border border-gray-100">
              <h2 className="text-xl font-semibold mb-4 text-right text-gray-800 border-b border-gray-200 pb-2">المنتجات المطلوبة</h2>
              
              <div className="space-y-4">
                {orderData.cartItems.map((item, index) => {
                  // Handle different image sources
                  let imageSrc = null;
                  if (item.product?.color_image?.Image) {
                    imageSrc = `${process.env.NEXT_PUBLIC_IMAGE_SRC || 'https://www.fradaksa.net/back/Laravel/public'}/products/${item.product.color_image.Image}`;
                  } else if (item.product?.Image) {
                    imageSrc = item.product.Image;
                  } else if (item.CollectionName && item.CollectionProducts?.length > 0) {
                    // For collections, use the first product image
                    const firstProduct = item.CollectionProducts[0];
                    if (firstProduct?.MainPhoto?.Image) {
                      imageSrc = `https://www.fradaksa.net/back/Laravel/public/Attachment/${firstProduct.productID}/${firstProduct.colorID || ''}/${firstProduct.MainPhoto.Image}`;
                    }
                  }
                  
                  return (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow flex-row-reverse">
                      <div className="flex items-center gap-4 flex-row-reverse">
                                                <div className="w-16 h-16 rounded overflow-hidden bg-gray-100 flex items-center justify-center border border-gray-200">
                          <SafeImage 
                            src={imageSrc}
                            alt={item.product?.Name || item.CollectionName || 'Product'} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-right">
                          <h3 className="font-medium text-gray-900 text-lg">
                            {item.product?.Name || item.CollectionName || 'Product'}
                          </h3>
                          <p className="text-sm text-gray-600 mb-1">
                            الكمية: <span className="font-semibold">{item.Quantity}</span>
                          </p>
                          {item.product?.variantid && (
                            <p className="text-sm text-gray-500">
                              المتغير: {item.product.variantid}
                            </p>
                          )}
                          {item.CollectionName && item.CollectionProducts?.length > 0 && (
                            <p className="text-sm text-blue-600">
                              عدد المنتجات في المجموعة: {item.CollectionProducts.length}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-left">
                        <span className="font-bold text-lg text-gray-900">
                          <i className="icon-rial text-sm"></i>
                          {item.price || item.total || 0}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Payment Method */}
          <div className="payment-method bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-semibold mb-4 text-right">طريقة الدفع</h2>
            <div className="text-right">
              <span className="mr-2">
                {paymentMethod === "tabby" && "Tabby"}
                {paymentMethod === "moyasar" && "Moyasar"}
                {paymentMethod === "telr" && "Telr"}
                {paymentMethod === "apple" && "Apple Pay"}
              </span>
              <span className="font-medium"> : الطريقة المختارة</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <p className="text-sm text-gray-600 text-center mb-2">
              انقر على الزر أدناه لإتمام الطلب وإنشاء الفاتورة
            </p>
            <CheckoutButton 
              decodedData={decodedData}
              token={token}
              API_URL={API_URL}
            />
            
            <Link 
              href="/cart"
              className="px-8 py-3 rounded-lg font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-all"
            >
              العودة للسلة
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
