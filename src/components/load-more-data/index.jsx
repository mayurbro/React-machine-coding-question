import { useEffect, useState } from "react";
import "./style.css";
export default function LoadMore() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const [disabledbtn, setDisabledbtn] = useState(false);
  async function fetchProducts() {
    console.log("Call on count");

    try {
      setLoading(true);
      const response = await fetch(
        `https://dummyjson.com/products?limit=20&skip=${
          count === 0 ? 0 : count * 20
        }`
      );
      setLoading(false);

      const data = await response.json();
      console.log(data.products);
      setProducts((prevData) => [...prevData, ...data.products]);
    } catch (error) {
      console.log(error);
    }
  }

  function handleLoadMore() {
    setCount(count + 1);
  }
  //   fetchProducts();
  useEffect(() => {
    if (products.length === 100) {
      setDisabledbtn(true);
    }
  }, [products]);
  useEffect(() => {
    fetchProducts();
  }, [count]);

  if (loading) {
    return <div>Please wait! data is loading</div>;
  }
  return (
    <div className="load-container">
      <h1>Load More Data</h1>
      <div className="product-container">
        {products.map((product, index) => (
          <div className="product" key={index}>
            <img
              className="img-product"
              src={product.thumbnail}
              alt={product.title}
            />
            <p>{product.title}</p>
          </div>
        ))}
      </div>

      <button
        style={{
          padding: "10px 20px",
          // background: "black",
          color: "black",
          width: "200px",
          cursor: "pointer",
          margin: "10px 0",
        }}
        disabled={disabledbtn}
        onClick={handleLoadMore}
      >
        Load more data
      </button>
      {disabledbtn && <p>You have reached the limit</p>}
    </div>
  );
}
