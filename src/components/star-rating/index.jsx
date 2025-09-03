import { useState } from "react";
import { FaStar } from "react-icons/fa";
import "./style.css";
export default function StarRating({ noOfStars = 5 }) {
  // set state for rating and hover
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  console.log("rating: " + rating);
  console.log("hover: " + hover);
  function handleClick(getCurrentId) {
    console.log(getCurrentId);
    setRating(getCurrentId);
  }
  function handleMouseOver(getCurrentId) {
    setHover(getCurrentId);
    console.log(getCurrentId);
  }

  function handleMouseLeave() {
    setHover(hover);
    console.log(rating);
  }
  return (
    <div>
      {[...Array(noOfStars)].map((_, index) => {
        index += 1;
        // console.log("index" + index);
        return (
          <FaStar
            className={index <= (rating || hover) ? "active" : "inactive"}
            key={index}
            onClick={() => handleClick(index)}
            onMouseEnter={() => handleMouseOver(index)}
            onMouseLeave={() => handleMouseLeave()}
            size={40}
          />
        );
      })}
    </div>
  );
}
