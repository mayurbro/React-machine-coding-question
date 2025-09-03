import { useEffect, useState } from "react";
import "./style.css";
export default function GenerateColor() {
  // create state for type of color and color
  const [typeOfColor, setTypeOfColor] = useState("hex");
  const [color, setColor] = useState("white");
  console.log("color" + color);
  //   create a function which will give us a random number selection
  // based on the index of the array
  function generateRandomNumers(length) {
    return Math.floor(Math.random() * length);
  }
  // function to generate hex color
  function handleGenerateHex() {
    const hexRandom = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    console.log(hexRandom.length);
    let hexColor = "#";
    for (let i = 0; i < 6; i++) {
      hexColor += hexRandom[generateRandomNumers(hexRandom.length)];
    }
    setColor(hexColor);

    console.log(hexColor);
  }

  function handleGenerateRGB() {
    const r = generateRandomNumers(256);
    const g = generateRandomNumers(256);
    const b = generateRandomNumers(256);
    setColor(`rgb(${r},${g},${b})`);
    console.log(`rgb(${r},${g},${b})`);
  }
  useEffect(() => {
    if (typeOfColor === "hex") {
      handleGenerateHex();
    } else {
      handleGenerateRGB();
    }
  }, [typeOfColor]);
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: color,
        display: "flex",
        flexDirection: "column",
        // justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          paddingTop: "20px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          gap: "5px",
          alignItems: "center",
        }}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            background: "black",
            color: "white",
          }}
          onClick={() => setTypeOfColor("hex")}
        >
          Hex Color
        </button>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            background: "black",
            color: "white",
          }}
          onClick={() => setTypeOfColor("rgb")}
        >
          RGB Color
        </button>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            background: "black",
            color: "white",
          }}
          onClick={() =>
            typeOfColor === "hex" ? handleGenerateHex() : handleGenerateRGB()
          }
        >
          Generate Random Color
        </button>
      </div>

      <div>
        {typeOfColor === "hex" ? (
          <div
            style={{
              margin: "20px auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span>Hex Color</span>
            <span>{color}</span>
          </div>
        ) : (
          <div
            style={{
              margin: "20px auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span>RGB Color</span>
            <span>{color}</span>
          </div>
        )}
      </div>
    </div>
  );
}
