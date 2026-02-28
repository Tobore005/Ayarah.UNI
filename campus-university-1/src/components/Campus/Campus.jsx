import React from "react";
import "./Campus.css";
import campusImage from "../../assets/illustrations/campus.jpg"; // Example image path

const Campus = () => {
  return (
    <div className="campus container">
      <h2>Our Campus</h2>
      <img src={campusImage} alt="Campus view" className="campus-image" />
      <p>
        Welcome to our beautiful campus! Our university is located in a vibrant area with state-of-the-art facilities, green spaces, and a community that fosters learning and growth. 
      </p>
      <p>
        We offer a variety of resources for students, including libraries, laboratories, and recreational areas. Our campus is designed to provide an enriching environment that encourages collaboration and innovation.
      </p>
      <p>
        Join us for campus tours, events, and activities that showcase the spirit of our university. We look forward to welcoming you!
      </p>
    </div>
  );
};

export default Campus;