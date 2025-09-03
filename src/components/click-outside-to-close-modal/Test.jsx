import { useRef, useState } from "react";
import useClickOtsideToClose from ".";

export default function ClickOutSideToClose() {
  const ref = useRef();
  const [showContent, setOpenModal] = useState(false);
  useClickOtsideToClose(ref, () => setOpenModal(false));
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        margin: "20px auto",
      }}
    >
      {showContent ? (
        <div
          ref={ref}
          style={{
            border: "1px solid black",
            borderRadius: "5px",
            padding: "10px",
          }}
        >
          <h1>This is a random content</h1>
          <p>
            Please click outside of this to close this. It won't close if you
            click inside of this content
          </p>
        </div>
      ) : (
        <button
          style={{ padding: "8px 16px", background: "#000000", color: "white" }}
          onClick={() => setOpenModal(true)}
        >
          Show Content
        </button>
      )}
    </div>
  );
}
