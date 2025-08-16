// src/components/Header.jsx
// import React from "react";
import "./navbar.css";

function Header() {
  return (
    <header className="header">
      <h1>My Website</h1>
      <nav>
        <ul>
          <li>
            <a href="./Home">Home</a>
          </li>
          <li>
            <a href="/Contact">Contact</a>
          </li>
          <li>
            <a href="/About">About</a>
          </li>
          <li>
            <a href="/Services">Services</a>
          </li>
          <li>
            <a href="/Blogs">Blogs</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
