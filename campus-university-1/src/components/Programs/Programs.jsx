import React from "react";
import "./Programs.css";
import programImage1 from "../../assets/illustrations/program1.png";
import programImage2 from "../../assets/illustrations/program2.png";
import programImage3 from "../../assets/illustrations/program3.png";

const Programs = () => {
  const programs = [
    {
      id: 1,
      title: "Computer Science",
      description: "Learn the fundamentals of programming and software development.",
      image: programImage1,
    },
    {
      id: 2,
      title: "Business Administration",
      description: "Gain insights into business management and entrepreneurship.",
      image: programImage2,
    },
    {
      id: 3,
      title: "Graphic Design",
      description: "Explore the world of visual communication and design principles.",
      image: programImage3,
    },
  ];

  return (
    <div className="programs container">
      <h2>Our Programs</h2>
      <div className="programs-list">
        {programs.map((program) => (
          <div key={program.id} className="program-card">
            <img src={program.image} alt={program.title} />
            <h3>{program.title}</h3>
            <p>{program.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Programs;