import {
  FaCode,
  FaLaptopCode,
  FaRobot,
  FaLightbulb,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaBootstrap,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiVite,
} from "react-icons/si";

function About() {
  return (
    <div className="content">
      <h1 className="section-title">About Me</h1>

      <div className="underline"></div>

      <p className="about-text">
        I'm a Full Stack Web Developer(MERN) and UI/UX Designer with a deep passion for AI and Machine Learning. I specialize in creating modern, intuitive digital experiences that not only look great but also work seamlessly across platforms.

        With a strong foundation in both frontend and backend technologies. 
      </p>

      <p className="about-text">
        I enjoy solving real-world problems by blending clean design, smart code, and the power of AI. Whether it’s building a responsive website or experimenting with AI models to enhance user interaction, I love pushing the boundaries of what’s possible. My goal is to bring ideas to life in a way that's both innovative and meaningful.
      </p>

       <p className="about-text">
        I’m currently pursuing my Bachelor's degree at Sahyadri College Of Engineering and Management, Mangalore with a current CGPA of 8.66.
      </p>

      <h2 className="sub-title">What I'm Doing</h2>

      <div className="services">
        <div className="service-card">
          <FaCode className="service-icon" />
          <div>
            <h3>Web Development</h3>
            <p>
              Building responsive and modern websites using React and
              JavaScript.
            </p>
          </div>
        </div>

        <div className="service-card">
          <FaLaptopCode className="service-icon" />
          <div>
            <h3>Full Stack Development</h3>
            <p>
              Developing frontend and backend applications using MERN
              technologies.
            </p>
          </div>
        </div>

        <div className="service-card">
          <FaRobot className="service-icon" />
          <div>
            <h3>AI & Machine Learning</h3>
            <p>
              Building AI-powered educational and productivity
              applications.
            </p>
          </div>
        </div>

        <div className="service-card">
          <FaLightbulb className="service-icon" />
          <div>
            <h3>Problem Solving</h3>
            <p>
              Solving real-world challenges through software engineering.
            </p>
          </div>
        </div>
      </div>

      <h2 className="sub-title tech-title">Tech Stack</h2>

      <div className="tech-grid">

        <div className="tech-card">
          <FaHtml5 style={{ color: "#E34F26" }} />
          <span>HTML</span>
        </div>

        <div className="tech-card">
          <FaCss3Alt style={{ color: "#1572B6" }} />
          <span>CSS</span>
        </div>

        <div className="tech-card">
          <FaJs style={{ color: "#F7DF1E" }} />
          <span>JavaScript</span>
        </div>

        <div className="tech-card">
          <FaReact style={{ color: "#61DAFB" }} />
          <span>ReactJS</span>
        </div>

        <div className="tech-card">
          <SiVite style={{ color: "#A855F7" }} />
          <span>Vite</span>
        </div>

        <div className="tech-card">
          <FaNodeJs style={{ color: "#339933" }} />
          <span>Node JS</span>
        </div>

        <div className="tech-card">
          <SiExpress style={{ color: "#BDBDBD" }} />
          <span>Express</span>
        </div>

        <div className="tech-card">
          <FaBootstrap style={{ color: "#7952B3" }} />
          <span>Bootstrap</span>
        </div>

        <div className="tech-card">
          <SiFirebase style={{ color: "#FFCA28" }} />
          <span>Firebase</span>
        </div>

        <div className="tech-card">
          <FaJava style={{ color: "#EA2D2E" }} />
          <span>Java</span>
        </div>

        <div className="tech-card">
          <SiMongodb style={{ color: "#47A248" }} />
          <span>MongoDB</span>
        </div>

        <div className="tech-card">
          <SiMysql style={{ color: "#00BFFF" }} />
          <span>SQL</span>
        </div>

        <div className="tech-card">
          <FaGitAlt style={{ color: "#F05032" }} />
          <span>Git</span>
        </div>

        <div className="tech-card">
          <FaGithub style={{ color: "#FFFFFF" }} />
          <span>GitHub</span>
        </div>

      </div>
    </div>
  );
}

export default About;