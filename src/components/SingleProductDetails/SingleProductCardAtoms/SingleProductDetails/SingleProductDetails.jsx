"use client";

import Card from "react-bootstrap/Card";
import "./SingleProductDetails.css";
import ReactStars from "react-stars";
import { useEffect, useState } from "react";
import AvilableOrNotComp from "./SingleProductDetailsAtoms/AvilableOrNotComp";
import Image from "next/image";
import TabbyPromo from "@/components/Tabby/TabbyPromo/TabbyPromo";
import { useMainContext } from "@/Context/MainContext";
import Link from "next/link";

const SingleProductDetails = ({
  type,
  setShowDetailsMenu,
  productData,
  setChoosedColorIndex,
}) => {

  const imageSrc = process.env.NEXT_PUBLIC_IMAGE_SRC;
  const [avilableSizes, setAvilableSizes] = useState([]);
  const [selectedColorName, setSelectedColorName] = useState(null);
  const [selectedThickness, setSelectedThickness] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [productQuantity, setProductQuantity] = useState(null);
  let [close, setClose] = useState(true);
  const [choosedProductVariantBarcode, setChoosedProductVariantBarcode] =
    useState(null);
  const [cartDataLength, setCartDataLength] = useState(0);
  useEffect(() => {
    setProductQuantity(productData?.allQuantity);
    if (productData?.variants == null) {
      setProductQuantity(productData?.Quantity);
      setChoosedProductVariantBarcode(productData?.Barcode);
    }
    if (productData?.variants) {
      if (productData?.variants?.colors?.length >= 0) {
        setSelectedColorName(productData?.variants?.colors[0]?.colorName);
        setAvilableSizes(productData?.variants?.colors[0]?.variantSizes);
      } else if (productData?.variants?.thickness >= 0) {
        setSelectedThickness(
          productData?.variants?.thickness[0]?.thicknessName
        );
        setAvilableSizes(productData?.variants?.thickness[0]?.variantSizes);
      }
    }
  }, [productData]);
  // when choose color
  const handleSelectColor = (color, index) => {
    setChoosedColorIndex(index);
    setSelectedColorName(color.colorName);
    setSelectedSize(null);
    if (color.variantSizes?.length > 0) {
      setAvilableSizes(color?.variantSizes);
      setProductQuantity(null);
      setChoosedProductVariantBarcode(null);
    } else {
      setProductQuantity(color?.variantQuantity);
      setChoosedProductVariantBarcode(color?.VariantBarcode);
    }
  };
  // when choose thickness
  const handleSelectThickness = (thickness) => {
    setSelectedThickness(thickness?.thicknessName);
    setSelectedSize(null);
    if (thickness.variantSizes?.length > 0) {
      setAvilableSizes(thickness?.variantSizes);
      setProductQuantity(null);
      setChoosedProductVariantBarcode(null);
    } else {
      setProductQuantity(thickness?.variantQuantity);
      setChoosedProductVariantBarcode(thickness?.VariantBarcode);
    }
  };
  // when choose size
  const handleSelectSize = (matchedSize) => {
    setProductQuantity(matchedSize?.variantQuantity);
    setSelectedSize(matchedSize?.sizeName);
    setChoosedProductVariantBarcode(matchedSize?.VariantBarcode);
  };
  const { wishData, toggleWishList, wishlistReload, cartData, addToCartFunc } =
    useMainContext();
  // check if product in wish list
  const [isInWishList, setIsInWishList] = useState(false);
  useEffect(() => {
    const getWishListProducts = async () => {
      let isInWishList =
        wishData &&
        wishData.some((product) => product.slug == productData?.slug);
      setIsInWishList(isInWishList);
    };
    getWishListProducts();
  }, [productData, wishData]);
  // check cartData length
  useEffect(() => {
    setCartDataLength(cartData.cartlengh);
  }, [cartData]);
  // Start Tabby Logic
  const [tabbyPrice, setTabbyPrice] = useState(null);
  const [scriptLoading, setScriptLoading] = useState(true);
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.tabby.ai/tabby-promo.js";
    document.body.appendChild(script);
    script.onload = () => {
      setScriptLoading(false);
    };
  }, []);
  useEffect(() => {
    setTabbyPrice(productData?.Price);
  }, [productData]);
  return (
    <Card className="detail-content">
      <Card.Body>
        <Card.Title>
          <h5>{productData?.Name}</h5>
        </Card.Title>
        <div className="code-rate-holder">
          <span className="code">{productData?.Barcode}</span>
          <div className="rate">
            {productData?.Reviews?.averageRating > 0 ? (
              <>
                <div className="number-evaluators">
                  &#41;
                  <span>{productData?.Reviews?.length}</span>
                  <span>تقييم</span>
                  &#40;
                </div>
                <ReactStars
                  count={5}
                  size={30}
                  half={true}
                  value={productData?.Reviews?.averageRating}
                  edit={false}
                  color1={"#c1c1c1"}
                  color2={"#ffd700"}
                />
              </>
            ) : null}
          </div>
        </div>
        {productData?.trademark && productData.trademark?.TrademarkName ? (
          <div className="trademark-container">
            <h6>:العلامة التجارية</h6>
            <span>{productData.trademark?.TrademarkName}</span>
          </div>
        ) : null}

        <div className="price-container">
          <h6>:السعر</h6>
          {productData?.Discount > 0 ? (
            <>
              <div className="price-after-disc">
                <i className="icon-rial text-base" />
                <span>{productData?.Price}</span>
              </div>
              <div className="price-before-disc">
                <i className="icon-rial text-base" />
                <span>{productData?.SellPricePlusTax}</span>
              </div>
            </>
          ) : (
            <div className="price-after-disc">
              <i className="icon-rial text-base" />
              <span>{productData?.Price}</span>
            </div>
          )}
        </div>
        {!scriptLoading ? <TabbyPromo price={tabbyPrice} /> : null}

        {productData?.variants != null ? (
          <>
            {productData.variants?.colors &&
            productData.variants?.colors?.length > 0 ? (
              <div className="color-product-holder">
                <h6>إختر لون</h6>
                <div className="color-image-holder">
                  {productData?.variants.colors?.length > 0 &&
                    productData.variants?.colors.map((color, index) => (
                      <div
                        onClick={() => handleSelectColor(color, index)}
                        key={index}
                        className="image-color"
                        style={{
                          cursor: "pointer",
                          border:
                            selectedColorName == color?.colorName
                              ? "1px solid #000"
                              : "1px solid #ddd",
                        }}
                      >
                        <Image
                          priority
                          src={`${imageSrc}/products/${color?.images[0]}`}
                          width={50}
                          height={50}
                          alt={productData?.Name}
                          className="max-w-[50px] max-h-[50px]"
                        />
                      </div>
                    ))}
                </div>
              </div>
            ) : null}

            {productData?.variants?.thickness &&
            productData.variants?.thickness?.length > 0 ? (
              <div className="thickness-container mt-2">
                <h6>إختر سٌمك</h6>
                <div className="thickness-list mt-3">
                  {productData.variants.thickness?.length > 0 &&
                    productData.variants.thickness.map((thickness, index) => (
                      <div
                        onClick={() => handleSelectThickness(thickness)}
                        key={index}
                        className={`thickness-item ${
                          thickness?.thicknessName == selectedThickness &&
                          "bg-blackColor text-whiteColor"
                        } `}
                      >
                        {thickness?.thicknessName}
                      </div>
                    ))}
                </div>
              </div>
            ) : null}

            {productData?.allSizes != null ? (
              <div className="size-container mt-2">
                <h6>إختر مقاس</h6>
                <div className="sizes-list mt-3">
                  {productData.allSizes?.length > 0 &&
                    productData.allSizes?.map((size, index) => {
                      const matchedSize = avilableSizes.find(
                        (avilableSize) => avilableSize?.sizeName === size
                      );
                      return (
                        <div
                          key={index}
                          onClick={() => handleSelectSize(matchedSize)}
                          className={`single-size ${
                            selectedSize == size &&
                            "bg-blackColor text-whiteColor"
                          } ${
                            matchedSize?.sizeName != size &&
                            "opacity-25 pointer-events-none"
                          } 
                          ${
                            matchedSize?.variantQuantity == 0 &&
                            "opacity-25 pointer-events-none"
                          }
                          `}
                        >
                          {size}
                        </div>
                      );
                    })}
                </div>
              </div>
            ) : null}

            {/* {productQuantity != null ? ( */}
              <AvilableOrNotComp productQuantity={productQuantity} />
            {/* ) : null} */}
          </>
        ) : (
          <>
            {/* {productQuantity != null ? ( */}
              <AvilableOrNotComp productQuantity={productQuantity} />
            {/* ) : null} */}
          </>
        )}
        <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 mt-4 text-sm ">
          <button
            onClick={() =>
              toggleWishList(isInWishList ? "remove" : "add", productData?.slug)
            }
            disabled={wishlistReload}
            className={`${
              wishlistReload ? "opacity-30" : "opacity-100"
            } bg-blackColor border-[1px] border-solid border-blackColor text-whiteColor hover:bg-whiteColor hover:text-blackColor px-[20px] py-1 rounded-lg transition-all duration-300`}
          >
            {wishlistReload
              ? "loading..."
              : isInWishList
              ? "الحذف من الأمنيات"
              : "أضف للأمنيات"}
          </button>
          <button
            className={`${
              productQuantity > 0
                ? "bg-blackColor text-whiteColor opacity-100"
                : "bg-whiteColor text-blackColor opacity-50 pointer-events-none"
            } border-[1px] border-solid border-blackColor hover:bg-whiteColor hover:text-blackColor px-[20px] py-1 rounded-lg transition-all duration-300`}
            style={{ opacity: "1" }}
            onClick={() => {
              addToCartFunc(
                "add",
                choosedProductVariantBarcode,
                productData?.Price
              );
              setClose(false);
            }}
          >
            أضف للسلة
          </button>
          {type == "menu" && cartDataLength > 0 && (
            <Link
              href="/cart"
              onClick={() => {
                setShowDetailsMenu(false);
              }}
              className="bg-blackColor text-center text-whiteColor opacity-100 border-[1px] border-solid border-blackColor hover:bg-whiteColor hover:text-blackColor px-[20px] py-1 rounded-lg transition-all duration-300 w-[91%] md:w-[50%] m-auto"
            >
              عربه التسوق ({cartDataLength})
            </Link>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};
export default SingleProductDetails;
