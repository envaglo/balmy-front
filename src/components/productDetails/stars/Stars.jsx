"use client";

import ReactStars from "react-stars";

const StarRating = ({ edit }) => {
  const ratingChanged = (newRating) => {
    console.log(newRating);
  };

  return (
    <ReactStars
      edit={edit}
      count={5}
      onChange={ratingChanged}
      size={24}
      color2={"#ffd700"}
    />
  );
};

export default StarRating;
