import { useState } from "react";
import NavBar from "./components/NavigationBar";
import Test from "./components/Test";
import Home from "./components/Home";
import Skills from "./sections/Skill";
import Education from "./sections/Education";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div id="progress"></div>
      <NavBar />
      <Home />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
