import React from "react";
import Navbar from "./components/navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Programs from "./components/Programs/Programs";
import Title from "./components/Title/Title";
import About from "./components/About/About";
import Campus from "./components/Campus/Campus";
import Testimonials from "./components/Testimonials/Testimonials";

const App = () => {
  return (
    <div>
      <Navbar />
      <section id="home">
        <Hero />
      </section>
      <div className="container">
        <section id="programs">
          <Title subTitle='Our PROGRAM' title='What we Offer' />
          <Programs />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="campus">
          <Title subTitle='Gallery' title='Campus Photos' />
          <Campus/>
        </section>
        <section id="testimonials">
          <Title subTitle='TESTIMONIALS' title='What Our Students Say' />
          <Testimonials/>
        </section>
      </div>
    </div>
  );
};

export default App;
