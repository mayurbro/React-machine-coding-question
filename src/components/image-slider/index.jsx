import { useEffect, useState } from "react";
import "./style.css";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export default function ImageSlider({ imageUrl, limit, page }) {
  // state for setting images
  const [image, setImage] = useState([]);
  const [slider, setSlider] = useState(0);

  //   Loading state
  const [loading, setLoading] = useState(null);

  // error message
  const [errors, setError] = useState("");

  async function fetchImages(url) {
    try {
      setLoading(true);
      const fetchData = await fetch(`${url}?limit=${limit}`);
      const data = await fetchData.json();
      if (data) {
        setLoading(false);
      }
      console.log(data);
      setImage(data);
    } catch (error) {
      setLoading(false);
      setError(error);
      console.log(error);
    }
  }

  useEffect(() => {
    if (imageUrl !== "") {
      fetchImages(imageUrl);
    }
  }, [imageUrl]);
  if (loading) {
    return <div>Loading data ! Please wait </div>;
  }
  if (errors) {
    return <div>Error Occured {errors}</div>;
  }

  function handleClickPrev() {
    setSlider(slider === 0 ? image.length - 1 : slider - 1);
  }
  function handleClickNext() {
    setSlider(slider === image.length - 1 ? 0 : slider + 1);
  }
  return (
    <div className="container">
      <h2>Image Slider</h2>
      <BsArrowLeftCircleFill
        className="arrow arrow-left"
        onClick={handleClickPrev}
      />

      {image && image.length
        ? image.map((imageItem, index) => (
            <img
              key={index}
              src={imageItem.download_url}
              alt={imageItem.download_url}
              className={
                slider === index ? "current-image" : "hide-current-image"
              }
            />
          ))
        : null}

      <BsArrowRightCircleFill
        className="arrow arrow-right"
        onClick={handleClickNext}
      />
      <span className="circle-indicator">
        {image && image.length
          ? image.map((_, index) => (
              <button
                className={
                  slider === index
                    ? "current-indicator"
                    : "current-indicator inactive-indicator"
                }
                key={index}
              ></button>
            ))
          : null}
      </span>
    </div>
  );
}
