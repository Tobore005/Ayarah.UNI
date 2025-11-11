import React from "react";
import "./About.css";
import about_img from "../../assets/about.png";
import play_icon from "../../assets/play-icon.png";

const About = () => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={about_img} alt="" className="about-img" />
        <img src={play_icon} alt="" className="play-icon" />
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tommorrow's Leaders Today</h2>
        <p>
          At our university, we are committed to nurturing today’s leaders by
          providing an environment that fosters growth, knowledge, and purpose.
          We believe education is not just about acquiring information, but
          about shaping individuals who will make a lasting impact on their
          communities and the world at large. Our mission is rooted in guiding
          students to develop critical thinking, leadership, and resilience,
          ensuring they are fully equipped to embrace the challenges of tomorrow
          while making meaningful contributions today.
        </p>
        <p>
          Embark on a transformative educational journey with our comprehensive
          programs that go beyond the classroom. With cutting-edge curriculums
          designed to meet the demands of a dynamic global landscape, our
          courses empower students with practical knowledge, in-demand skills,
          and innovative approaches to problem-solving. We aim to create
          lifelong learners who are confident in their abilities, adaptable in
          their careers, and committed to excellence in all they do. Every
          element of our academic experience is crafted to help students thrive
          both personally and professionally.
        </p>
        <p>
          With a strong focus on innovation, hands-on learning, and personalized
          mentorship, we provide an experience that is tailored to meet diverse
          aspirations. Whether you dream of becoming a teacher, administrator,
          or educational leader, our range of programs offers the perfect
          pathway to achieve your goals and unlock your full potential. By
          combining mentorship, research, and real-world practice, we prepare
          you to shape the future of education with confidence, vision, and
          purpose. This is more than an education—it is the foundation for
          leadership and lasting impact.
        </p>
      </div>
    </div>
  );
};

export default About;
