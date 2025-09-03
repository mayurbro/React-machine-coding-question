import { useState } from "react";
import MenuList from "./MenuList";
import { FaPlus, FaMinus } from "react-icons/fa";
export default function MenuItem({ menuItem }) {
  //   return <div>{menuItem ? <div>{menuItem.label}</div> : null}</div>;
  const [displayCurrentChildren, setDisplayCurrentChildren] = useState({});

  function handleToggleBtn(getCurrentLabel) {
    // console.log(displayCurrentChildren);
    setDisplayCurrentChildren({
      ...displayCurrentChildren, //stores true or false values
      [getCurrentLabel]: !displayCurrentChildren[getCurrentLabel], //take a temp key as getCurrentLabel
    });
    console.log(displayCurrentChildren);
  }
  console.log(displayCurrentChildren);
  return (
    <li>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "2px",
        }}
      >
        <p>{menuItem.label}</p>
        {menuItem && menuItem.children && menuItem.children.length > 0 ? (
          <span onClick={() => handleToggleBtn(menuItem.label)}>
            {displayCurrentChildren[menuItem.label] ? (
              <FaMinus color="white" />
            ) : (
              <FaPlus color="white" />
            )}
          </span>
        ) : null}
      </div>

      {menuItem &&
      menuItem.children &&
      menuItem.children.length > 0 &&
      displayCurrentChildren[menuItem.label] ? (
        <MenuList list={menuItem.children} />
      ) : null}
    </li>
  );
}
