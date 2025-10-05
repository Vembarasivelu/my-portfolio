import React from "react";
import Header from "./Components/Header";
import About from "./Components/About";
import Education from "./Components/Education";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import Languages from "./Components/Languages";
import Certificates from "./Components/Certificates";
import "./index.css";

function App() {
  return (
    <div>
      <Header />
      <About />
      <Education/>
      <Skills />
      <Languages />
      <Certificates />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;

