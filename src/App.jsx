import { useState } from "react";

// import "./App.css";
import Accoridian from "./components/accordian";
import GenerateColor from "./components/generate-random-color";
import StarRating from "./components/star-rating";
import ImageSlider from "./components/image-slider";
import LoadMore from "./components/load-more-data";
import TreeView from "./components/tree-view";
import menus from "./components/tree-view/data";
import ChangeTheme from "./components/change-theme";
import ScrollIndicator from "./components/scroll-indicator";
import ModelPopUp from "./components/modal-popup/ModalTest";
import ProfileFinder from "./components/github-profile-finder";
import AutocpmpleteSearch from "./components/autocomplete-search-bar";
import FetchCustomHook from "./components/usefetchhook";
import ClickOutSideToClose from "./components/click-outside-to-close-modal/Test";
import ScrollTopBottom from "./components/scroll-bottom-top";
import ScrollToSection from "./components/scroll-bottom-top/ScrollToSection";
function App() {
  return (
    <>
      {/* <Accoridian /> */}
      {/* <GenerateColor /> */}
      {/* <StarRating noOfStars={10} /> */}

      {/* <ImageSlider imageUrl={"https://picsum.photos/v2/list"} limit={"10"} /> */}

      {/* <LoadMore /> */}

      {/* Tree menu recursive menu */}
      {/* <TreeView menus={menus} /> */}

      {/* Change Theme */}
      {/* <ChangeTheme /> */}

      {/* Scroll indicator */}
      {/* <ScrollIndicator
        productUrl={"https://dummyjson.com/products?limit=100"}
      /> */}

      {/* <ModelPopUp /> */}

      {/* Search git hub profiles */}
      {/* <ProfileFinder /> */}

      {/* Auto complete search bar fetching data on input */}
      {/* <AutocpmpleteSearch /> */}

      {/* Custom fetch hook  */}
      {/* <FetchCustomHook /> */}

      {/* Close content by clicking outside the box */}
      {/* <ClickOutSideToClose /> */}

      {/* Scroll top and bottom */}
      {/* <ScrollTopBottom /> */}

      {/* Scroll to particular section */}
      <ScrollToSection />
    </>
  );
}

export default App;
