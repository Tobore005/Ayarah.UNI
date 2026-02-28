import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about container">
      <h2>About Us</h2>
      <p>
        At Campus University, we are dedicated to shaping the minds of future leaders. Our mission is to provide a transformative educational experience that empowers students to excel in their chosen fields. We believe in fostering a diverse and inclusive environment where every student can thrive.
      </p>
      <p>
        Our values are rooted in integrity, innovation, and excellence. We strive to create a community that encourages collaboration, critical thinking, and lifelong learning. Join us in our journey to make a positive impact on the world through education.
      </p>
      <img src="../../assets/illustrations/about-us.png" alt="About Us Illustration" className="about-image" />
    </div>
  );
};

export default About;