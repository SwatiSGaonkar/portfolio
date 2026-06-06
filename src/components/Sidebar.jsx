import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBirthdayCake,
} from "react-icons/fa";

import resumePDF from "../assets/resume.pdf";

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="profile-box">

        <div className="profile-placeholder">
          👩🏻‍💻
        </div>

        <h2 className="name">
          Swati Sunil Gaonkar
        </h2>

        <div className="role">
          Computer Science Student |
          <br />
          Full Stack Developer
        </div>

        <a
          href={resumePDF}
          download
          className="resume-btn"
        >
          Download Resume
        </a>

      </div>

      <div className="contact-section">

        <div className="info-card">

          <div className="icon-box">
            <FaEnvelope />
          </div>
          
          

          <div>
            <small>EMAIL</small>

            <p>
              swatisunilgaonkar@gmail.com
            </p>
          </div>

        </div>

        <div className="info-card">

          <div className="icon-box">
            <FaPhone />
          </div>

          <div>
            <small>PHONE</small>

            <p>
              +91 6360283840
            </p>
          </div>

        </div>

        <div className="info-card">

          <div className="icon-box">
            <FaBirthdayCake />
          </div>

          <div>
            <small>BIRTHDAY</small>

            <p>
              05 September 2005
            </p>
          </div>

        </div>

        <div className="info-card">

          <div className="icon-box">
            <FaMapMarkerAlt />
          </div>

          <div>
            <small>LOCATION</small>

            <p>
              Mangalore, Karnataka
            </p>
          </div>

        </div>

      </div>

      <div className="social-links">

        <a
          href="https://github.com/SwatiSGaonkar"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/swati-sunil-gaonkar-dev/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

      </div>

    </div>
  );
}

export default Sidebar;