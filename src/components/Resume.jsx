import { FaBookOpen } from "react-icons/fa";

function Resume() {
  return (
    <div className="content">

      <h1 className="section-title">Resume</h1>
      <div className="underline"></div>

      {/* EDUCATION */}

      <div className="resume-section-title">
        <FaBookOpen />
        <h2>Education</h2>
      </div>

      <div className="resume-timeline">

        <div className="timeline-block">
          <div className="timeline-dot"></div>

          <div className="timeline-content">
            <h3>Sahyadri College of Engineering and Management</h3>

            <span>2023 – Present</span>

            <p>
              currently pursuing my Bachelor's degree at Sahyadri College Of Engineering and Management, Mangalore with a current CGPA of 8.66.
            </p>
          </div>
        </div>

        <div className="timeline-block">
          <div className="timeline-dot"></div>

          <div className="timeline-content">
            <h3>VD Hegde Indp PU College, Haliyal</h3>

            <span>2021 – 2023</span>

            <p>
Completed my Pre-University education with a focus on PCMB (Physics, Chemistry, Mathematics, and Biology), with 95.66%.            </p>
          </div>
        </div>

        <div className="timeline-block">
          <div className="timeline-dot"></div>

          <div className="timeline-content">
            <h3>Vimal V Deshpande School Of Excellence, Haliyal</h3>

            <span>2020 – 2021</span>

            <p>
              Successfully completed my SSLC (10th grade) with a strong academic record, gaining a solid foundation in core subjects and actively participating in extracurricular and co-curricular activities with 85.4%.
            </p>
          </div>
        </div>

      </div>

      {/* EXPERIENCE */}

      <div className="resume-section-title">
        <FaBookOpen />
        <h2>Experience</h2>
      </div>

      <div className="resume-timeline">

        <div className="timeline-block">
          <div className="timeline-dot"></div>

          <div className="timeline-content">
            <h3>
              Full Stack Development Intern – Cognifyz Technologies
            </h3>

            <span>Feb 2026 – Mar 2026</span>

            <p>
              Worked on Full Stack Development projects, improved
              problem-solving skills, collaborated on practical tasks,
              and gained hands-on experience in frontend and backend
              web development technologies.
            </p>
          </div>
        </div>

      </div>

      {/* SKILLS */}

      <h2 className="resume-heading">My Skills</h2>

      <div className="skills-box">

        <div className="skill">
          <div className="skill-title">
            <span>HTML / CSS</span>
            <span>95%</span>
          </div>

          <div className="progress">
            <div
              className="progress-fill"
              style={{ width: "95%" }}
            ></div>
          </div>
        </div>

        <div className="skill">
          <div className="skill-title">
            <span>JavaScript</span>
            <span>90%</span>
          </div>

          <div className="progress">
            <div
              className="progress-fill"
              style={{ width: "90%" }}
            ></div>
          </div>
        </div>

        <div className="skill">
          <div className="skill-title">
            <span>React</span>
            <span>85%</span>
          </div>

          <div className="progress">
            <div
              className="progress-fill"
              style={{ width: "85%" }}
            ></div>
          </div>
        </div>

        <div className="skill">
          <div className="skill-title">
            <span>MERN Stack</span>
            <span>80%</span>
          </div>

          <div className="progress">
            <div
              className="progress-fill"
              style={{ width: "80%" }}
            ></div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Resume;