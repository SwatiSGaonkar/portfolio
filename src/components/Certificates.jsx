import deloitteCyberImg from "../certificates/deloitte-cyber.png";
import deloitteDataImg from "../certificates/deloitte-data.png";
import genaiImg from "../certificates/genai.png";
import infosysImg from "../certificates/infosys-python.png";
import cognifyImg from "../certificates/cognify.png";
import osImg from "../certificates/operating-system.jpg";

import deloitteCyberPdf from "../certificates-pdf/deloitte-cyber.pdf";
import deloitteDataPdf from "../certificates-pdf/deloitte-data.pdf";
import genaiPdf from "../certificates-pdf/genai.pdf";
import infosysPdf from "../certificates-pdf/infosys-python.pdf";
import cognifyPdf from "../certificates-pdf/cognifyz.pdf";
import osPdf from "../certificates-pdf/operating-system.pdf";

function Certificates() {

  const certificates = [
    {
      title: "Deloitte Cyber Job Simulation",
      image: deloitteCyberImg,
      pdf: deloitteCyberPdf,
    },

    {
      title: "Deloitte Data Analytics Job Simulation",
      image: deloitteDataImg,
      pdf: deloitteDataPdf,
    },

    {
      title: "Career Essentials in Generative AI",
      image: genaiImg,
      pdf: genaiPdf,
    },

    {
      title: "Full Stack Development Internship",
      image: cognifyImg,
      pdf: cognifyPdf,
    },

    {
      title: "Infosys Basics of Python",
      image: infosysImg,
      pdf: infosysPdf,
    },

    {
      title: "Fundamentals of Operating Systems",
      image: osImg,
      pdf: osPdf,
    },
  ];

  return (
    <div className="content">

      <h1 className="section-title">
        Certifications
      </h1>

      <div className="underline"></div>

      <div className="certificate-grid">

        {certificates.map((cert, index) => (

          <div
            key={index}
            className="certificate-card"
          >

            <a
              href={cert.pdf}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="certificate-image"
              />
            </a>

            <h3>{cert.title}</h3>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Certificates;