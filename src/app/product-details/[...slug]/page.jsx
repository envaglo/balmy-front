import { getIsLogin } from "@/actions/Authentication";
import {
  getProductDetailsData,
  getProductReviews,
} from "@/actions/ProductDetails";
import ProductDetailsTabs from "@/components/productDetails/productDetailsTabs/ProductDetailsTabs";
import SingleProductCard from "@/components/SingleProductDetails/1-SingleProductCard/SingleProductCard";
let imageSrc = process.env.NEXT_PUBLIC_IMAGE_SRC;
export async function generateMetadata({ params }) {
  let pageParams = await params;
  let productData = await getProductDetailsData(pageParams.slug[0]);
  let title = productData.Name;
  let description =
    productData?.descriptions?.productDescription?.[0]?.Description ||
    "اكتشف هذا المنتج المميز على بالمي بأفضل الأسعار.";
  let productUrl = `https://balmy-dev.envaglo.net/product-details/${productData.Barcode}`;
  let image = `${imageSrc}/products/${
    (productData?.variants?.colors &&
      productData?.variants?.colors[0]?.images[0]) ||
    (productData?.imagesWithoutColor && productData?.imagesWithoutColor[0])
  }`;
  return {
    title: title,
    description: description,
    other: {
      lang: "ar",
      dir: "rtl",
    },
    openGraph: {
      title: title,
      description: description,
      url: productUrl,
      siteName: "balmy.com.sa",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: productData.Name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: [image],
    },
    other: {
      "og:title": title,
      "og:description": description,
      "og:image": image,
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:url": productUrl,
      "og:type": "website",
      "og:site_name": "balmy.sa",
    },
  };
}

const page = async ({ params }) => {
  let pageParams = await params;
  let productData = await getProductDetailsData(pageParams.slug[0]);
  let productReviews = await getProductReviews(productData.ProductID);
  let isLoggedIn = await getIsLogin();
  return (
    <>
      {/* <ProductDetails product={productData} isLoggedIn={isLoggedIn} /> */}
      <SingleProductCard productData={productData} />
      <ProductDetailsTabs
        product={productData}
        productReviews={productReviews}
        // productID={productData.ProductID}
        isLoggedIn={isLoggedIn}
      />
      {/* <SimilarProducts /> */}
    </>
  );
};

export default page;
