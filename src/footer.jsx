// src/components/Footer.jsx
// import React from "react";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>©My Website</p>
      <ul>
        <li>
          <a href="/fullstack">Full Stack Course</a>
        </li>
        <li>
          <a href="/python">Python Course</a>
        </li>
      </ul>
    </footer>
  );
}

export default Footer;
