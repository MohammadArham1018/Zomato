import React from "react";
import "../../styles/auth.css";
import "../../styles/vars.css";
import "./reels.css";
import { Link } from "react-router-dom";
import Reels from "../../components/Reels";

const Home = () => {
  return (
    <>
      <Reels fetchUrl={"http://localhost:3000/api/food"} />
    </>
  );
};

export default Home;
