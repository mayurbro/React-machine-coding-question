import useLoaclStorage from "./LocalStorage";
import "./style.css";
export default function ChangeTheme() {
  const [theme, setTheme] = useLoaclStorage("theme", "dark");

  function handleSetTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }
  console.log(theme);
  return (
    <div className="dark-light-container" data-theme={theme}>
      <div className="container">
        <p>Hello world</p>
        <button onClick={() => handleSetTheme()}>Change Theme</button>
      </div>
    </div>
  );
}
