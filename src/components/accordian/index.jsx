import { useState } from "react";
import data from "./data";
import "./style.css";
const Accoridian = () => {
  // stored the ids of individual items
  const [selected, setSelected] = useState(null);
  //   enable multiselection button
  const [enableMultiSelection, setenableMultiSelection] = useState(false);
  //   console.log(enableMultiSelection);

  // set the values of array for multiple selection
  const [multiSelection, setMultiSelection] = useState([]);

  function handleSelection(getCurrentId) {
    setSelected(getCurrentId === selected ? null : getCurrentId);
  }
  function handleMultipleSelection(getCurrentId) {
    // copying values in temp array and spread the values of multipleselection array
    // it will not affect the original array
    let cpMultipleSelection = [...multiSelection];
    // initial it will gives -1 it means array is empty
    let findIndexOfCurrentId = cpMultipleSelection.indexOf(getCurrentId);
    console.log(findIndexOfCurrentId);

    console.log(findIndexOfCurrentId);
    if (findIndexOfCurrentId === -1) {
      // add the ids inside the array using push method
      cpMultipleSelection.push(getCurrentId);
    } else {
      // remove the ids if its is already selected
      cpMultipleSelection.splice(findIndexOfCurrentId, 1);
    }

    // now set the values of multipleSelection
    setMultiSelection(cpMultipleSelection);
    console.log(cpMultipleSelection);
  }
  //   console.log(selected);
  return (
    <div className="wrapper">
      <h2>Accordian</h2>
      <button onClick={() => setenableMultiSelection(!enableMultiSelection)}>
        {enableMultiSelection
          ? "Disable Multiple Selection"
          : "Enable Multiple Selection"}
      </button>

      <div className="accordian">
        {data && data.length > 0 ? (
          data.map((dataItem) => {
            return (
              <div className="item" key={dataItem.id}>
                <div
                  onClick={() =>
                    enableMultiSelection
                      ? handleMultipleSelection(dataItem.id)
                      : handleSelection(dataItem.id)
                  }
                  className="title"
                >
                  <h3>{dataItem.question}</h3>
                  <span>+</span>
                </div>
                {
                  /* based on selection we will render the answers */
                  enableMultiSelection
                    ? multiSelection.indexOf(dataItem.id) !== -1 && (
                        <div>{dataItem.answer}</div>
                      )
                    : selected === dataItem.id && <div>{dataItem.answer}</div>
                }
                {}
              </div>
            );
          })
        ) : (
          <div>No data found</div>
        )}
      </div>
    </div>
  );
};
export default Accoridian;
