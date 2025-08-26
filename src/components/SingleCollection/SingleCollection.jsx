import SingleProductImageHolder from "../SingleProductDetails/SingleProductCardAtoms/SingleProductImageHolder/SingleProductImageHolder";
import { CollectionProducts } from "./CollectionAtoms/CollectionProducts/CollectionProducts";
import "./SingleCollection.css"

const SingleCollection = ({singleCollectionData}) => {

  const imageSrc = process.env.NEXT_PUBLIC_IMAGE_SRC;
  
  return (
    <section className="collection-comp">
          <div className="collection-details">
            <div className="collection-content">
              <h5>{singleCollectionData?.CollectionName}</h5>
              <div className="price-container">
                <h6>:السعر</h6>
                <div>
                  <span>{singleCollectionData?.Price}</span>
                  <i className="icon-rial text-base"></i>
                </div>
              </div>
              <h6 className="discription" dangerouslySetInnerHTML={{ __html: singleCollectionData.Discription }}></h6>
              <div className="customize-alert">
                <p>قم بتخصيص منتجاتك داخل العرض</p>
                <span className="icon-cheveron-down"></span>
              </div>
            </div>
            <SingleProductImageHolder productData={singleCollectionData?.products} images={singleCollectionData?.CollectionsPhoto} imgUrl={`${imageSrc}/Attachment/Collections/${singleCollectionData?.CollectionID}/`}/>
          </div>
          {singleCollectionData.products&&
          <CollectionProducts 
          collectionId={singleCollectionData?.CollectionID}
          collectionProducts={singleCollectionData?.products}
          />
          }
        </section>
  )
}

export default SingleCollection