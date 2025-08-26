"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const CheckoutButton = ({ 
  decodedData, 
  token, 
  API_URL 
}) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFinalCheckout = async () => {
    if (!decodedData) return;
    
    setIsLoading(true);
    setError(null);
    
    console.log("Full decoded data:", decodedData);
    
    try {
      // Extract shipping data from the payload structure
      const shippingAddress = decodedData.data?.ShippingAddress;
      const shippingCity = decodedData.data?.ShippingCity;
      const deliveryComments = decodedData.data?.DeliveryComments || "";
      const paymentMethod = decodedData.method;
      
      console.log("Extracted data:", {
        shippingAddress,
        shippingCity,
        deliveryComments,
        paymentMethod,
        card: decodedData.card
      });
      
      // Validate required fields
      if (!shippingAddress) {
        setError("عنوان الشحن مطلوب");
        setIsLoading(false);
        return;
      }
      
      if (!shippingCity) {
        setError("مدينة الشحن مطلوبة");
        setIsLoading(false);
        return;
      }
      
      if (!paymentMethod) {
        setError("طريقة الدفع مطلوبة");
        setIsLoading(false);
        return;
      }
      
      console.log("Validation passed. Proceeding with API call...");
      console.log("Token:", token);
      console.log("API_URL:", API_URL);

      let payload;
      if (paymentMethod === "moyasar") {
        if (!decodedData.card) {
          setError("Missing Moyasar card data");
          setIsLoading(false);
          return;
        }
        payload = {
          ShippingAddress: shippingAddress,
          ShippingCity: shippingCity,
          DeliveryComments: deliveryComments,
          Method: "moyasar",
          card: decodedData.card,
        };
      } else {
        const Method =
          paymentMethod === "tabby"
            ? "tabby"
            : paymentMethod === "telr"
            ? "telr"
            : "apple";

        payload = {
          ShippingAddress: shippingAddress,
          ShippingCity: shippingCity,
          DeliveryComments: deliveryComments,
          Method,
        };
      }

      console.log("Payload being sent:", payload);
      
      try {
        const res = await fetch(`${API_URL}/makeOrder`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        });
        
        console.log("Response status:", res.status);
        console.log("Response headers:", res.headers);

        let data = {};
        try {
          data = await res.json();
          console.log("Response data:", data);
        } catch (parseError) {
          console.error("Error parsing response:", parseError);
          data = {};
        }

        if (!res.ok) {
          const errorMessage = data?.message || data || `Request failed: ${res.status}`;
          setError(typeof errorMessage === "string" ? errorMessage : JSON.stringify(errorMessage));
          setIsLoading(false);
          return;
        }

        const result = data;

        if (result?.error) {
          setError(result.error);
          setIsLoading(false);
          return;
        }

        // Handle different payment methods
        if (paymentMethod === "tabby" || paymentMethod === "apple" || paymentMethod === "moyasar") {
          if (result?.data) {
            router.push("/success");
          } else {
            router.push("/failed");
          }
          return;
        }

        // For other methods, check if there's a transaction URL
        const trxUrl = result?.data?.transaction_url || result?.data?.source?.transaction_url || result?.transaction_url;
        if (trxUrl) {
          window.location.href = trxUrl;
          return;
        }

        // If successful, redirect to success page
        if (result?.status === 200 || result?.status === 201) {
          router.push("/success");
        } else {
          setError("تعذر إتمام عملية الدفع. يرجى المحاولة مرة أخرى.");
        }
      } catch (fetchError) {
        console.error("Fetch error:", fetchError);
        setError("حدث خطأ في الاتصال بالخادم");
        setIsLoading(false);
        return;
      }
    } catch (err) {
      setError("حدث خطأ أثناء إتمام عملية الدفع");
      console.error("Checkout error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={handleFinalCheckout}
        disabled={isLoading}
        className={`px-8 py-3 rounded-lg font-semibold text-white transition-all ${
          isLoading 
            ? "bg-gray-400 cursor-not-allowed" 
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {isLoading ? "جاري المعالجة..." : "إتمام الطلب والدفع"}
      </button>
      
      {/* Error Display */}
      {error && (
        <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
          {error}
        </div>
      )}
    </>
  );
};

export default CheckoutButton;
