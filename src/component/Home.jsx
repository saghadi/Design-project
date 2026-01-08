import React from "react";
import Header from "./Header";
import Banner from "./Banner";
import Trusted from "./Trusted";
import About from "./About";
import Decoding from "./Decoding";
import Digital from "./Digital";
import FAQ from "./FAQ";
import Footer from "./Footer";

const Home = () => {
  return (
    <>
      <Banner />
      <Trusted />
      <About />
      <Decoding />
      <Digital />
      <FAQ />
    </>
  );
};

export default Home;
