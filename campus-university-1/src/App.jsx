import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Programs from "./components/Programs/Programs";
import Campus from "./components/Campus/Campus";
import About from "./components/About/About";
import Testimonials from "./components/Testimonials/Testimonials";
import Title from "./components/Title/Title";
import Footer from "./components/Footer/Footer";
import "./index.css";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Programs />
      <Campus />
      <About />
      <Testimonials />
      <Title />
      <Footer />
    </div>
  );
};

export default App;