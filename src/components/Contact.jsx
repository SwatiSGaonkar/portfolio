import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUniversity,
} from "react-icons/fa";

function Contact() {
  return (
    <div className="content">

      <h1 className="section-title">
        Contact
      </h1>

      <div className="underline"></div>

      <div className="contact-page">

        <div className="contact-card">
          <h3>
            <FaEnvelope /> Email
          </h3>

          <p>
            swatisunilgaonkar@gmail.com
          </p>
        </div>

        <div className="contact-card">
          <h3>
            <FaPhone /> Phone
          </h3>

          <p>
            +91 6360283840
          </p>
        </div>

        <div className="contact-card">
          <h3>
            <FaMapMarkerAlt /> Home Addresses
          </h3>

          <p>
            <strong>Address 1:</strong>
            <br />
            Anant Nilay, Yallapur Naka,
            <br />
            Haliyal, Uttara Kannada,
            <br />
            Karnataka
          </p>

          <br />

          <p>
            <strong>Address 2:</strong>
            <br />
            Near Railway Station, Jamgod,
            <br />
            Ankola, Uttara Kannada,
            <br />
            Karnataka
          </p>
        </div>

        <div className="contact-card">
          <h3>
            <FaUniversity /> College
          </h3>

          <p>
            Sahyadri College of Engineering and Management, Mangalore
          </p>
        </div>

      </div>

      <div className="message-box">

        <h2>Send Message</h2>

        <input
          type="text"
          placeholder="Your Name"
          className="contact-input"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="contact-input"
        />

        <textarea
          rows="5"
          placeholder="Your Message"
          className="contact-input"
        ></textarea>

        <button className="send-btn">
          Send Message
        </button>

      </div>

    </div>
  );
}

export default Contact;