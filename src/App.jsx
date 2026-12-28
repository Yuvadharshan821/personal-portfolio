import React from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";

import "./styles/portfolio.css";

function App() {
  return (
    <>
      <Navbar />

      <Home />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Contact />

      <Footer />
    </>
  );
}

export default App;