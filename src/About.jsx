import React from "react";
import { FaCode, FaPaintBrush, FaBolt, FaUsers } from "react-icons/fa";
import { motion } from "framer-motion";

export default function AboutMe() {
  return (
    <section
      id="about"
      className="min-h-screen bg-gradient-to-b from-black via-purple-950 to-black text-white py-16 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold mb-6 text-purple-400 drop-shadow-lg"
        >
          About Me
        </motion.h2>

        {/* Intro para */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg text-gray-300 mb-12"
        >
          I’m{" "}
          <span className="text-teal-400 font-semibold">Vaishnavi Jaiswal</span>
          , a passionate Web Developer with a love for building modern,
          responsive, and user-friendly digital experiences. With strong
          problem-solving skills and a keen eye for design, I strive to create
          products that combine{" "}
          <span className="text-purple-300 font-semibold">
            aesthetics and performance
          </span>
          .
        </motion.p>

        {/* Skills Cards */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {[
            {
              icon: <FaCode className="text-4xl text-cyan-400 mb-4 mx-auto" />,
              title: "Frontend Development",
              desc: "React, Tailwind CSS, JavaScript",
            },
            {
              icon: (
                <FaPaintBrush className="text-4xl text-cyan-400 mb-4 mx-auto" />
              ),
              title: "UI/UX Design",
              desc: "Figma, Prototyping, Wireframing",
            },
            {
              icon: <FaBolt className="text-4xl text-cyan-400 mb-4 mx-auto" />,
              title: "Problem Solving",
              desc: "DSA, Debugging, Optimization",
            },
            {
              icon: <FaUsers className="text-4xl text-cyan-400 mb-4 mx-auto" />,
              title: "Collaboration",
              desc: "Teamwork, Agile, Code Reviews",
            },
          ].map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-purple-800/60 hover:bg-purple-700 transition rounded-2xl p-6 shadow-lg border border-purple-500/40 hover:border-purple-400 hover:shadow-purple-500/40"
            >
              {card.icon}
              <h3 className="text-xl font-semibold text-purple-300">
                {card.title}
              </h3>
              <p className="text-gray-300 mt-2">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* My Journey */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 bg-purple-900/60 rounded-2xl p-8 shadow-lg border border-purple-600/40 hover:border-purple-400 hover:shadow-purple-500/40 transition text-left"
        >
          <h3 className="text-2xl font-bold mb-4 text-purple-300 text-center">
            My Journey
          </h3>
          <p className="text-gray-300 leading-relaxed">
            I started my coding journey with a passion for technology and
            design. Over time, I’ve worked on multiple projects, from responsive
            websites to creative UI designs. My focus has always been to write{" "}
            <span className="text-purple-300 font-semibold">
              clean, efficient code
            </span>{" "}
            while delivering meaningful user experiences.
            <br />
            I aim to become a skilled full-stack developer and contribute to
            impactful projects that make a difference.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
