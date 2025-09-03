import { useRef } from "react";

export default function ScrollToSection() {
  const ref = useRef(null);
  const data = [
    {
      label: "first section",
      style: {
        background: "blue",
        width: "100%",
        height: "500px",
      },
    },

    {
      label: "second section",
      style: {
        background: "orange",
        width: "100%",
        height: "500px",
      },
    },

    {
      label: "third section",
      style: {
        background: "green",
        width: "100%",
        height: "500px",
      },
    },
  ];
  function handleScroll() {
    let pos = ref.current.getBoundingClientRect().top;
    window.scrollTo({ top: pos, behavior: "smooth" });
  }
  return (
    <div
      style={{
        margin: "20px auto",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <button onClick={handleScroll}>Click to Scroll</button>

      {data && data.length
        ? data.map((item, index) => {
            index += 1;
            return (
              <div
                ref={index === 2 ? ref : null}
                key={index}
                style={item.style}
              >
                <h2>{item.label}</h2>
              </div>
            );
          })
        : null}
    </div>
  );
}
