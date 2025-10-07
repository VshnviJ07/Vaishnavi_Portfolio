import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar1";
import Home from "./Home";
import Skills from "./Skills";
import Contact from "./Contact";
import About from "./About";
import Project from "./Project";
import PageNotFound from "./PageNotFound";
// import TextReader from "./TextReader"; // ✅ global reader

function App() {
  return (
    <>
      <Navbar />

      <h1>Hello, I'm Vaishnavi Jaiswal</h1>
      <p>Web Developer | Programmer | Designer</p>

      {/* ✅ Global text reader
      <TextReader /> */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} /> 
        {/* 404 Page */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
