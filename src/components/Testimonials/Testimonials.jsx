import React from "react";
import "./Testimonials.css";
import next_icon from "../../assets/next-icon.png";
import back_icon from "../../assets/back-icon.png";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";

const Testimonials = () => {
  return (
    <div className="testimonials">
      <img src={next_icon} alt="" className="next-btn" />
      <img src={back_icon} alt="" className="back-btn" />
      <div className="slider">
        <ul>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="" />
                <div>
                  <h3>Olamide Ademakin</h3>
                  <span>Ayarah.Uni, Nigeria</span>
                </div>
              </div>
              <p>
                “Attending Ayarah Uni has been a transformative experience. The
                faculty and resources empowered me to grow academically and
                personally, and the supportive environment made learning
                enjoyable. I'm proud to be part of a community that encourages
                excellence and innovation.”
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="" />
                <div>
                  <h3>Mandar Zenin</h3>
                  <span>Ayarah.Uni, India</span>
                </div>
              </div>
              <p>
                “Attending Ayarah Uni has been a transformative experience. The
                faculty and resources empowered me to grow academically and
                personally, and the supportive environment made learning
                enjoyable. I'm proud to be part of a community that encourages
                excellence and innovation.”
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="" />
                <div>
                  <h3>Angel Mark</h3>
                  <span>Ayarah.Uni, Rwanda</span>
                </div>
              </div>
              <p>
                “Attending Ayarah Uni has been a transformative experience. The
                faculty and resources empowered me to grow academically and
                personally, and the supportive environment made learning
                enjoyable. I'm proud to be part of a community that encourages
                excellence and innovation.”
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="" />
                <div>
                  <h3>David Dumo</h3>
                  <span>Ayarah.Uni,Ghana</span>
                </div>
              </div>
              <p>
                “Attending Ayarah Uni has been a transformative experience. The
                faculty and resources empowered me to grow academically and
                personally, and the supportive environment made learning
                enjoyable. I'm proud to be part of a community that encourages
                excellence and innovation.”
              </p>
            </div>
          </li>

        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
