import Link from "next/link"
import { Col, Container, Row } from "react-bootstrap"
import EmptyData from "../utils/EmptyData/EmptyData";
import "./Collections.css"

const Collections = ({allCollectionData}) => {

  const imageSrc = process.env.NEXT_PUBLIC_IMAGE_SRC
  return (
    <section className="collections-container">
          <Container fluid>
            <Row style={{ justifyContent: " end" }}>
              {allCollectionData.length > 0
                ? allCollectionData.map((collection,index) => (
                    <Col  sm={6} md={4} lg={3} key={index}>
                      <Link
                        href={`/collection/${collection?.CollectionID}`}
                        style={{ textDecoration: "none", color: "unset" }}
                      >
                        <div className="collection-card">
                          <div className="image-container ">
                            <img
                            loading="lazy"
                              src={`${imageSrc}/Attachment/Collections/${collection.CollectionID}/${collection?.MainPhoto}`}
                              alt={collection?.CollectionName}
                            />
                            <span><i classNmae="icon-rial text-base"/> وفر حتي {collection?.Discount} </span>
                            
                          </div>
                          <div className="collection-products-image">
                            {collection?.products.map((product,index)=>
                             <div className="product-sub" key={index}>
                             <img loading="lazy" src={`${imageSrc}/products/${product?.MainPhoto}`}/>
                           </div>
                            )}
                          </div>
                          <div className="collection-card-footer">
                            <div className="collection-name">
                             {collection?.CollectionName}
                            </div>
                            <div className="collection-price">
                              <div className="price-after">
                                <span>{Number(collection?.Price)+Number(collection?.Discount)}</span>
                                <i classNmae="icon-rial text-base"/>
                              </div>
                              <div className="price-before">
                                <span>{collection?.Price}</span>
                                <i classNmae="icon-rial text-base"/>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </Col>
                  ))
                : <EmptyData text="لاتوجد عروض حالياً" style={{height:"45vh",padding:"0px"}}/>}
            </Row>
          </Container>
        </section>
  )
}

export default Collections