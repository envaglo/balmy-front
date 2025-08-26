const AvilableOrNotComp = ({ productQuantity, productQuantityAtCart }) => {
  
  return (
    <>
      {productQuantity > 0 ? (
        <div className="quatity-container" style={{ color: "green" }}>
          <p> متوفر </p>
        </div>
      ) : (
        <div className="quatity-container outstock">
          <p style={{ color: "#bf1029" }}>غير متوفر </p>
          <p role="button">! إخباري عندما يكون متاحاً</p>
        </div>
      )}
    </>
  );
};

export default AvilableOrNotComp;
