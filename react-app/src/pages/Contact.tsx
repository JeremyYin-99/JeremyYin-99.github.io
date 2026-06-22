import React from "react";
import "../styles/styles.css"; // Import stylesheet

const email = "jeremyyin99@gmail.com";
const emailLink = `mailto:${email}`;

const ContactPage: React.FC = () => {
  return (
    <section>
        <hr />
        <h2 className="contact-title">Contact Me: </h2>
        <ul className="contact-list">
          <li className="link">
            <div className="material-symbols-outlined">home</div>
            <a href="https://Jeremy-Yin.com">Jeremy-Yin.com</a>
          </li>
          <li>
            <span className="material-symbols-outlined">call</span>
            <a href="tel:4088318072">(408) 831-8072</a>
          </li>
          <li>
            <div className="material-symbols-outlined">mail</div>
            <a href={emailLink}>{email}</a>
          </li>
          <li>
            <span className="material-symbols-outlined">open_in_new</span>
            <a
              href="https://www.linkedin.com/in/jeremy-yin/"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/jeremy-yin/
            </a>
          </li>
        </ul>
      <h4>
        <em>Last updated: April 21, 2025</em>
      </h4>
      <div className="Spacer"></div>
    </section>
  );
};

export default ContactPage;
