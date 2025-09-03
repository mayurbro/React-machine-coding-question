import { useEffect, useState } from "react";
import "./style.css";
export default function ScrollIndicator({ productUrl }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollPercentage, setScrollPercentage] = useState(0);
  async function fetchProducts(url) {
    try {
      setIsLoading(true);
      const response = await fetch(url);
      const data = await response.json();
      console.log(data.products);
      setProducts(data.products);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  }

  useEffect(() => {
    fetchProducts(productUrl);
  }, [productUrl]);

  function handleScrollPercentage() {
    // console.log(
    //   document.body.scrollTop,
    //   document.documentElement.scrollTop,
    //   document.body.scrollHeight,
    //   document.documentElement.clientHeight
    // );

    const howMuchScrolled =
      document.body.scrollTop || document.documentElement.scrollTop;
    const totalHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    setScrollPercentage(Math.ceil((howMuchScrolled / totalHeight) * 100));
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScrollPercentage);
    return () => {
      window.removeEventListener("scroll", () => {});
    };
  }, []);
  console.log(scrollPercentage);
  if (isLoading) {
    return <div>Please wait ! Data is loading</div>;
  }
  return (
    <div>
      <div className="top-container">
        <h1>Custom Scroll Indicator</h1>
        {scrollPercentage > 0 && <h3>{scrollPercentage}%</h3>}
        <div className="scroll-progress-tracking-container">
          <div
            className="current-progress-bar"
            style={{ width: `${scrollPercentage}%` }}
          ></div>
        </div>
      </div>
      <div className="data-container">
        {products && products.length
          ? products.map((product, index) => <p key={index}>{product.title}</p>)
          : null}
      </div>
    </div>
  );
}
