import React from "react";
import "./reels.css";
import Reels from "../../components/Reels";

const Saved = () => {
  return <Reels fetchUrl={"http://localhost:3000/api/food/save"} />;
};

export default Saved;
