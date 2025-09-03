import { useState } from "react";
import { Modal } from "./Modal";
import "./modal.css";
export default function ModelPopUp() {
  const [popUpbtn, setPopUpbtn] = useState(false);

  function handlePopBtn() {
    setPopUpbtn(!popUpbtn);
  }
  return (
    <div className="popup-container">
      <button onClick={handlePopBtn}>Open modal</button>
      {popUpbtn && (
        <Modal
          handlePopBtn={handlePopBtn}
          id={"custom-id"}
          header={<h1>Customized Header</h1>}
          footer={<h1>Customized Footer</h1>}
          body={<div>Customized body</div>}
        />
      )}
    </div>
  );
}
