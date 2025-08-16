// src/App.jsx
import React from "react";
import Header from "./navbar";
import Footer from "./footer";
import Home from "./Home";
import About from "./About";
import Blogs from "./Blogs";
import Contact from "./Contact";
import Services from "./Services";

function App() {
  const Pages = "Home" | "Blogs" | "Contact" | "Services" | "About";
  let CurrentPage = "Home";
  let content;

  if (CurrentPage === "Home") {
    content = <Home />;
  } else if (CurrentPage === "Contact") {
    content = <Contact />;
  } else if (CurrentPage === "Blogs") {
    content = <Blogs />;
  } else if (CurrentPage === "Services") {
    content = <Services />;
  } else if (CurrentPage === "About") {
    content = <About />;
  }
  return (
    <div>
      <Header />
      <main style={{ padding: "20px" }}>{content}</main>
      <Footer />
    </div>
  );
}

export default App;
