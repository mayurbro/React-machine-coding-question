import { useRef } from "react";
import UseFetchHook from "../usefetchhook/UseFetchHook";
export default function ScrollTopBottom() {
  const { data, pending, errorMsg } = UseFetchHook(
    "https://dummyjson.com/products?limit=100"
  );
  const bottomRef = useRef(null);

  function handleScrollToTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }

  function handleScrollToBottom() {
    bottomRef.current.scrollIntoView({ behavior: "smooth" });
  }

  if (pending) {
    return <div>Please wait ! data is loading</div>;
  }
  console.log(data);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <button onClick={handleScrollToBottom}>Scroll Bottom</button>
      <p>Top portion</p>

      <ul>
        {data && data.length
          ? data.map((item, index) => <li key={index}>{item.title}</li>)
          : null}
      </ul>
      <div ref={bottomRef}>
        <p>Bottom portion</p>
        <button onClick={handleScrollToTop}>Scroll Top</button>
      </div>
    </div>
  );
}
