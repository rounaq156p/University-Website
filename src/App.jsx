import React, { useState } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Program from "./Components/Programs/Program";
import Title from "./Components/Title/Title";
import About from "./Components/About/About";
import Campus from "./Components/Campus/Campus";
import Testimonials from "./Components/Testimonials/Testimonials";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import Video from "./Components/VideoPlayer/Video";

const App = () => {
  const [playState, setPlayState] = useState(false);

  return (
    <div>
      <Navbar></Navbar>
      <Hero></Hero>
      <div className="container">
        <Title subTitle="Our PROGRAM" title="What We Offer"></Title>
        <Program></Program>
        <About setPlayState={setPlayState}></About>
        <Title subTitle="Gallery" title="Campus Photos"></Title>
        <Campus></Campus>
        <Title subTitle="Testomonials" title="What Student Says"></Title>
        <Testimonials></Testimonials>
        <Title subTitle="Contact Us" title="Get In Touch"></Title>
        <Contact></Contact>
        <Footer></Footer>
      </div>
      <Video playState={playState} setPlayState={setPlayState}></Video>
    </div>
  );
};

export default App;
