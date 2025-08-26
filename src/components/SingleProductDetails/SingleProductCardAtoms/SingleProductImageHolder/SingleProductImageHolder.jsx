"use client";

import Image from "next/image";
import "./SingleProductImageHolder.css";
import { useState, useEffect } from "react";
import { Carousel } from "react-bootstrap";

const SingleProductImageHolder = ({ productData, images,imgUrl}) => {
  
  const [hoveredPhoto, setHoveredPhoto] = useState(null);
  useEffect(() => {
    setHoveredPhoto(images[0]);
  }, [images]);
  return (
    <div className="image-holder-content">
      <div className="images-holder">
        <div className="main-image">
          <Image
            priority
            src={`${imgUrl}/${hoveredPhoto}`}
            width={500}
            height={500}
            alt={productData?.Name}
          />
        </div>

        <div className="sub-images">
          {images?.length > 0
            ? images.slice(0, 6).map((image, index) => (
                <div key={index} onMouseEnter={() => setHoveredPhoto(image)}>
                  <Image
                    priority
                    src={`${imgUrl}/${image}`}
                    width={80}
                    height={80}
                    alt={productData?.Name}
                    className="ml-2"
                  />
                </div>
              ))
            : null}
        </div>
      </div>

      <div className="slider-single-mo">
        <Carousel className="slider-single" interval={2000}>
          {images?.length > 0 ? (
            images?.slice(0, 6).map((image, index) => (
              <Carousel.Item key={index}>
                <Carousel.Caption key={index} className="relative">
                  <Image
                  priority
                    src={`${imgUrl}/${image}`}
                    alt={productData?.Name}
                    width={500}
                    height={500}
                    className="ml-2"
                  />
                </Carousel.Caption>
              </Carousel.Item>
            ))
          ) :null}
        </Carousel>
      </div>
    </div>
  );
};
export default SingleProductImageHolder;